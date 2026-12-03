import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';

type ChatAction = 'apply' | 'call' | 'whatsapp' | 'map';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  actions?: ChatAction[];
}

interface ChatbotWidgetProps {
  language: Language;
  isPro: boolean;
  onOpenApply: () => void;
}

export function ChatbotWidget({
  language,
  isPro,
  onOpenApply,
}: ChatbotWidgetProps) {
  const t = UI_COPY[language].chat;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: UI_COPY[language].chat.welcome,
      actions: ['apply', 'whatsapp'],
    },
  ]);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: t.welcome } : m)),
    );
  }, [t.welcome]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, messages.length, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          isPro,
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        actions?: ChatAction[];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Chat request failed');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
          actions: Array.isArray(data.actions) ? data.actions : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          role: 'assistant',
          text: t.fallbackError,
          actions: ['call', 'whatsapp'],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderAction = (action: ChatAction) => {
    if (action === 'apply') {
      return (
        <button
          key={action}
          type="button"
          onClick={() => {
            onOpenApply();
            setOpen(false);
          }}
          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#F5B700] text-[#14163A] font-bold text-xs inline-flex items-center gap-1.5 hover:brightness-95 transition"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.apply}</span>
        </button>
      );
    }

    if (action === 'call') {
      return (
        <a
          key={action}
          href={`tel:${ACADEMY_INFO.primaryPhone}`}
          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#2B2F8F] text-white font-semibold text-xs inline-flex items-center gap-1.5 hover:brightness-110 transition"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.call}</span>
        </a>
      );
    }

    if (action === 'whatsapp') {
      return (
        <a
          key={action}
          href={`https://wa.me/${ACADEMY_INFO.whatsappNumberInternational}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#0FA89A] text-white font-semibold text-xs inline-flex items-center gap-1.5 hover:brightness-95 transition"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.whatsapp}</span>
        </a>
      );
    }

    return (
      <a
        key={action}
        href={ACADEMY_INFO.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#14163A]/15 dark:border-white/20 text-[#14163A] dark:text-white font-semibold text-xs inline-flex items-center gap-1.5 hover:bg-[#F6F5FB] dark:hover:bg-white/10 transition"
      >
        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{t.actions.map}</span>
      </a>
    );
  };

  return (
    <>
      {/* Floating Gold Chat Button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.title}
          className="fixed bottom-20 end-4 min-[900px]:bottom-6 min-[900px]:end-6 z-40 min-h-[52px] min-w-[52px] px-4 rounded-full bg-[#F5B700] text-[#14163A] font-bold text-sm shadow-lg hover:brightness-95 active:scale-95 transition flex items-center justify-center gap-2"
        >
          <MessageSquareText className="w-5 h-5" aria-hidden="true" />
          <span className="hidden sm:inline">{t.title}</span>
        </button>
      )}

      {/* Chat Panel (Bottom sheet on mobile, 380x540 floating window on desktop) */}
      {open && (
        <div
          className="fixed inset-0 z-50 min-[900px]:inset-auto min-[900px]:bottom-6 min-[900px]:end-6 flex items-end min-[900px]:items-end justify-center bg-[#0C0D24]/50 min-[900px]:bg-transparent backdrop-blur-[2px] min-[900px]:backdrop-blur-none"
          onClick={() => setOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={t.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-[82vh] min-[900px]:w-[380px] min-[900px]:h-[540px] rounded-t-[24px] min-[900px]:rounded-[18px] bg-white dark:bg-[#16183A] shadow-2xl border border-[#14163A]/10 dark:border-white/15 flex flex-col overflow-hidden animate-sheet-up"
          >
            {/* Header */}
            <div className="bg-[#14163A] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#F5B700] truncate">{t.title}</h2>
                <p className="text-xs text-white/80 truncate">{t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-white/85 hover:bg-white/10 transition shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F5FB] dark:bg-[#0C0D24]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#2B2F8F] text-white rounded-be-sm'
                        : 'bg-white dark:bg-[#16183A] text-[#14163A] dark:text-slate-100 border border-[#14163A]/8 dark:border-white/10 rounded-bs-sm shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.role === 'assistant' && msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.actions.map((act) => renderAction(act))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div
                    aria-label="Assistant is typing"
                    className="rounded-2xl px-4 py-3 bg-white dark:bg-[#16183A] border border-[#14163A]/8 dark:border-white/10 flex items-center gap-1.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#2B2F8F] dark:bg-[#F5B700] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#2B2F8F] dark:bg-[#F5B700] animate-bounce [animation-delay:120ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#2B2F8F] dark:bg-[#F5B700] animate-bounce [animation-delay:240ms]" />
                  </div>
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="px-3 py-2 bg-white dark:bg-[#16183A] border-t border-[#14163A]/8 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
              {t.quickReplies.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(chip.prompt)}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/10 dark:border-white/15 text-xs font-semibold text-[#14163A] dark:text-slate-200 hover:border-[#2B2F8F] dark:hover:border-[#F5B700] whitespace-nowrap transition shrink-0"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-3 bg-white dark:bg-[#16183A] border-t border-[#14163A]/10 dark:border-white/10 flex items-center gap-2 shrink-0"
            >
              <label htmlFor="chatbot-input" className="sr-only">
                {t.placeholder}
              </label>
              <input
                id="chatbot-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                maxLength={500}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F6F5FB] dark:bg-[#0C0D24] border border-[#14163A]/12 dark:border-white/15 text-sm text-[#14163A] dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length === 0}
                aria-label={t.send}
                className="min-h-[44px] min-w-[44px] px-3.5 rounded-xl bg-[#F5B700] text-[#14163A] font-bold hover:brightness-95 disabled:opacity-50 transition flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
