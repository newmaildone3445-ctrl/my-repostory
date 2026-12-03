# Rising Star Computer Academy

Responsive, mobile-first web application for **Rising Star Computer Academy** (Rahim Yar Khan, Pakistan), featuring course discovery, Rising Star Pro pricing, Firestore-backed admissions with WhatsApp submission, English/Urdu (RTL) support, dark mode, and a Gemini-powered admissions advisor.

## How to Edit Courses, Fees, and Contact Details

All academy data lives in a single file: **`src/data/academyData.ts`**.

### 1. Edit Contact Details & Campus Address
Update `ACADEMY_INFO` in `src/data/academyData.ts`:
- `primaryPhone` and `whatsappNumberInternational` (used for `tel:` and `https://wa.me/...` links)
- `secondaryPhone`
- `address`, `addressShort`, `addressUr`, and `mapUrl`

### 2. Edit Admission Fee & Rising Star Pro Pricing
Update `FEE_CONFIG` in `src/data/academyData.ts`:
- `admissionFee`: One-time admission fee in PKR (currently `2000`)
- `proMonthlyFee`: Rising Star Pro monthly fee in PKR (currently `2500`)
- `proDiscountRate`: Fractional discount on monthly course fees (currently `0.2` for 20% off)
- `proPerks` / `proPerksUr`: Bullet points displayed on the Fees screen

> **Note:** If you change `admissionFee`, `proMonthlyFee`, or the min/max `monthlyFee` range, also update the matching validation constants in `firestore.rules` and redeploy rules so Firestore accepts the updated fee amounts.

### 3. Add or Edit Courses
Edit the `COURSES` array in `src/data/academyData.ts`. Each course object includes:
- `id`: Unique URL-safe slug (lowercase letters, numbers, and hyphens)
- `name` / `nameUr`: English and Urdu course titles
- `category`: `'Computer skills' | 'Online income' | 'English'`
- `monthlyFee`: Standard monthly fee in PKR
- `durationMonths`: Duration in months
- `emoji`, `iconBgLight`, `iconBgDark`: Card icon and pastel badge background
- `shortDesc` / `shortDescUr` & `fullDesc` / `fullDescUr`: Card and bottom-sheet descriptions
- `highlights` / `highlightsUr`: Key curriculum points
- `popular`: Set `true` to feature the course on the Home screen
- `riskNote` / `riskNoteUr`: Optional risk disclosure (included on Professional Trading)

### 4. Replace Academy Videos or Photos
- Videos for the **Watch Rising Star** section are configured in `ACADEMY_VIDEOS` (`public/videos/campus-tour.mp4` and `public/videos/skills-showcase.mp4`). Replace those `.mp4` files in `public/videos/` to update the videos while keeping native controls and poster frames.
- Gallery items and photos are configured in `ACADEMY_GALLERY` in `src/data/academyData.ts`.

### 5. AI Chatbot Knowledge Base
The Gemini assistant system instructions are defined in `ACADEMY_SYSTEM_INSTRUCTION` inside `server.ts`. Update that block whenever you add new courses, change fees, or update campus timings.
