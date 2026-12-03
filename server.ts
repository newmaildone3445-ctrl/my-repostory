import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ACADEMY_SYSTEM_INSTRUCTION = `You are the polite, helpful admissions advisor for Rising Star Computer Academy in Rahim Yar Khan (RYK), Pakistan.

EXACT ACADEMY FACTS (ONLY USE THESE FACTS):
- Name: Rising Star Computer Academy
- Tagline: "Learn skills that grow your career"
- Leadership: Led by an M.Phil (Computer) instructor with expert tutors.
- Classes: Available both Online and On campus. Admissions are currently OPEN.
- Address: Aligarh College 74-B, Satellite Town, RYK (Rahim Yar Khan), Pakistan.
- Primary Phone / WhatsApp: 03017643445 (WhatsApp link: wa.me/923017643445)
- Secondary Phone: 03481780081
- One-time Admission Fee: Rs 2,000
- Monthly Course Fees (PKR) & Durations:
  1. Office Management: Rs 5,000/month (2 months) [Computer skills]
  2. Graphic Design: Rs 8,000/month (3 months) [Computer skills]
  3. Artificial Intelligence (AI): Rs 10,000/month (2 months) [Computer skills]
  4. Web Designing: Rs 9,000/month (4 months) [Computer skills]
  5. Social Media Marketing: Rs 7,000/month (2 months) [Online income]
  6. E-commerce: Rs 8,000/month (3 months) [Online income]
  7. Freelancing: Rs 6,000/month (2 months) [Online income]
  8. YouTube & Facebook Automation: Rs 7,000/month (2 months) [Online income]
  9. SEO: Rs 6,000/month (2 months) [Online income]
  10. Blogging: Rs 5,000/month (2 months) [Online income]
  11. Professional Trading: Rs 10,000/month (3 months) [Online income] — Note: Financial markets involve risk; this course focuses on technical analysis, risk management, and disciplined trading education without guaranteed profits.
  12. English Language Beginners: Rs 5,000/month (3 months) [English]
  13. English Language Professional: Rs 6,000/month (3 months) [English]
- Rising Star Pro Plan: Rs 2,500/month. Includes 20% off monthly course fees, live weekly mentoring, recorded lectures, certificate, and freelance guidance.

STRICT RULES:
1. Keep replies brief (2 to 5 concise sentences or a compact list), warm, and polite.
2. Match the user's language: reply in Urdu if they write in Urdu (or Roman Urdu if they write in Roman Urdu), otherwise reply in clear English.
3. NEVER invent batch timings, class hours, extra discounts, certificates details beyond what is listed, or fees not stated above.
4. For unknown questions (e.g. exact class timings, seat availability, instructor schedules, or custom requests), politely tell the user to call or WhatsApp 03017643445 (or call 03481780081).
5. Suggest only relevant action buttons from: "apply" (Open admission form), "call" (Call now), "whatsapp" (WhatsApp), "map" (Open map).`;

type ChatAction = 'apply' | 'call' | 'whatsapp' | 'map';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        messages?: unknown;
        language?: unknown;
        isPro?: unknown;
      };

      if (!Array.isArray(body?.messages) || body.messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const sanitizedMessages: ChatMessageInput[] = body.messages
        .slice(-12)
        .filter(
          (m): m is ChatMessageInput =>
            typeof m === 'object' &&
            m !== null &&
            ((m as ChatMessageInput).role === 'user' || (m as ChatMessageInput).role === 'assistant') &&
            typeof (m as ChatMessageInput).text === 'string' &&
            (m as ChatMessageInput).text.trim().length > 0,
        )
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 1000),
        }));

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'At least one valid message is required.' });
        return;
      }

      const appLang = body.language === 'ur' ? 'Urdu' : 'English';
      const proNote =
        body.isPro === true
          ? 'Note: The user currently has Rising Star Pro enabled in the app (20% off monthly course fees + Rs 2,500/month Pro membership).'
          : '';

      const contents = sanitizedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      }));

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction: `${ACADEMY_SYSTEM_INSTRUCTION}\nApp UI language setting: ${appLang}. ${proNote}`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Brief, polite response matching the user language.',
              },
              actions: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                  enum: ['apply', 'call', 'whatsapp', 'map'],
                },
                description: 'Up to 3 helpful action buttons relevant to the reply.',
              },
            },
            required: ['reply', 'actions'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      let parsed: { reply: string; actions: ChatAction[] } = {
        reply: rawText,
        actions: ['whatsapp'],
      };

      try {
        const json = JSON.parse(rawText) as { reply?: unknown; actions?: unknown };
        if (typeof json.reply === 'string' && json.reply.trim().length > 0) {
          const validActions = Array.isArray(json.actions)
            ? json.actions.filter((a): a is ChatAction =>
                a === 'apply' || a === 'call' || a === 'whatsapp' || a === 'map',
              )
            : [];
          parsed = {
            reply: json.reply.trim(),
            actions: validActions.slice(0, 3),
          };
        }
      } catch {
        // If JSON parsing fails, return raw text safely
        if (!parsed.reply) {
          throw new Error('Empty response from Gemini');
        }
      }

      res.json(parsed);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error';
      console.error('Gemini chat API error:', msg);

      if (msg === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error: 'Assistant is temporarily unavailable. Please call or WhatsApp 03017643445.',
        });
        return;
      }

      res.status(502).json({
        error: 'Unable to reach our assistant right now. Please try again or WhatsApp 03017643445.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Rising Star Computer Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
