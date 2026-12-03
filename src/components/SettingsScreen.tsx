import React, { useState } from 'react';
import {
  MapPin,
  MessageCircle,
  Monitor,
  Moon,
  Phone,
  Sun,
  Trash2,
} from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';

export type ThemeMode = 'auto' | 'light' | 'dark';

interface SettingsScreenProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  classUpdates: boolean;
  onToggleClassUpdates: (next: boolean) => void;
  isPro: boolean;
  onTogglePro: (next: boolean) => void;
  onClearData: () => void;
}

export function SettingsScreen({
  themeMode,
  onChangeTheme,
  language,
  onChangeLanguage,
  classUpdates,
  onToggleClassUpdates,
  isPro,
  onTogglePro,
  onClearData,
}: SettingsScreenProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  const isUrdu = language === 'ur';
  const t = UI_COPY[language].settings;

  const themeOptions: { value: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { value: 'auto', label: t.auto, icon: <Monitor className="w-4 h-4" aria-hidden="true" /> },
    { value: 'light', label: t.light, icon: <Sun className="w-4 h-4" aria-hidden="true" /> },
    { value: 'dark', label: t.dark, icon: <Moon className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <div className="max-w-3xl space-y-6 pb-6">
      <header className="space-y-1">
        <h1 className="text-2xl min-[900px]:text-3xl font-extrabold text-[#14163A] dark:text-white">
          {t.title}
        </h1>
        <p className="text-sm text-[#14163A]/75 dark:text-slate-300">{t.subtitle}</p>
      </header>

      {/* Appearance & Language */}
      <section className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/8 dark:border-white/10 space-y-5">
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-[#14163A] dark:text-white">{t.appearance}</h2>
          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map((opt) => {
              const active = themeMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeTheme(opt.value)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold border transition inline-flex items-center justify-center gap-2 ${
                    active
                      ? 'bg-[#2B2F8F] text-white border-[#2B2F8F] dark:bg-[#F5B700] dark:text-[#14163A] dark:border-[#F5B700]'
                      : 'bg-[#F6F5FB] dark:bg-[#0C0D24] text-[#14163A] dark:text-slate-200 border-[#14163A]/10 dark:border-white/10'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-[#14163A]/8 dark:border-white/10">
          <h2 className="text-sm font-bold text-[#14163A] dark:text-white">{t.language}</h2>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { value: 'en', label: t.english },
                { value: 'ur', label: t.urdu },
              ] as const
            ).map((opt) => {
              const active = language === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLanguage(opt.value)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                    active
                      ? 'bg-[#2B2F8F] text-white border-[#2B2F8F] dark:bg-[#F5B700] dark:text-[#14163A] dark:border-[#F5B700]'
                      : 'bg-[#F6F5FB] dark:bg-[#0C0D24] text-[#14163A] dark:text-slate-200 border-[#14163A]/10 dark:border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggles */}
        <div className="pt-4 border-t border-[#14163A]/8 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#14163A] dark:text-white">{t.classUpdates}</p>
              <p className="text-xs text-[#14163A]/70 dark:text-slate-300 mt-0.5">
                {t.classUpdatesDesc}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={classUpdates}
              aria-label={t.classUpdates}
              onClick={() => onToggleClassUpdates(!classUpdates)}
              className={`min-h-[44px] min-w-[56px] px-1.5 flex items-center rounded-full transition-colors shrink-0 ${
                classUpdates ? 'bg-[#0FA89A] justify-end' : 'bg-[#14163A]/20 dark:bg-white/20 justify-start'
              }`}
            >
              <span className="w-7 h-7 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#14163A]/8 dark:border-white/10">
            <div>
              <p className="text-sm font-bold text-[#14163A] dark:text-white">{t.proToggle}</p>
              <p className="text-xs text-[#14163A]/70 dark:text-slate-300 mt-0.5">
                {t.proToggleDesc}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isPro}
              aria-label={t.proToggle}
              onClick={() => onTogglePro(!isPro)}
              className={`min-h-[44px] min-w-[56px] px-1.5 flex items-center rounded-full transition-colors shrink-0 ${
                isPro ? 'bg-[#0FA89A] justify-end' : 'bg-[#14163A]/20 dark:bg-white/20 justify-start'
              }`}
            >
              <span className="w-7 h-7 rounded-full bg-white shadow-sm block" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Card */}
      <section className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/8 dark:border-white/10 space-y-4">
        <h2 className="text-base font-bold text-[#14163A] dark:text-white">{t.contactTitle}</h2>

        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.primaryPhoneLabel}</p>
              <p className="font-bold text-[#14163A] dark:text-white tabular-nums" dir="ltr">
                {ACADEMY_INFO.primaryPhone}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`tel:${ACADEMY_INFO.primaryPhone}`}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5B700] text-[#14163A] font-bold text-xs inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY[language].sections.callNow}</span>
              </a>
              <a
                href={`https://wa.me/${ACADEMY_INFO.whatsappNumberInternational}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0FA89A] text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-[#14163A]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#14163A]/60 dark:text-slate-400">
                {t.secondaryPhoneLabel}
              </p>
              <p className="font-bold text-[#14163A] dark:text-white tabular-nums" dir="ltr">
                {ACADEMY_INFO.secondaryPhone}
              </p>
            </div>
            <a
              href={`tel:${ACADEMY_INFO.secondaryPhone}`}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14163A]/15 dark:border-white/20 text-[#14163A] dark:text-white font-semibold text-xs inline-flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY[language].sections.callNow}</span>
            </a>
          </div>

          <div className="pt-3 border-t border-[#14163A]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#14163A]/60 dark:text-slate-400">{t.addressLabel}</p>
              <p className="font-medium text-[#14163A] dark:text-white">
                {isUrdu ? ACADEMY_INFO.addressUr : ACADEMY_INFO.address}
              </p>
            </div>
            <a
              href={ACADEMY_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14163A]/15 dark:border-white/20 text-[#14163A] dark:text-white font-semibold text-xs inline-flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY[language].sections.openMap}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Clear Data */}
      <section className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-[#14163A] dark:text-white">{t.clearDataTitle}</h2>
          <p className="text-xs text-[#14163A]/70 dark:text-slate-300 mt-0.5">{t.clearDataDesc}</p>
          {clearedNotice && (
            <p className="text-xs font-semibold text-[#0FA89A] mt-2">{t.clearedToast}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {confirmClear ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onClearData();
                  setConfirmClear(false);
                  setClearedNotice(true);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition"
              >
                {t.confirmClear}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#14163A]/15 dark:border-white/20 text-xs font-semibold"
              >
                {t.cancel}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setClearedNotice(false);
                setConfirmClear(true);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.clearDataBtn}</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
