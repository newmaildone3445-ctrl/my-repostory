import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  COURSES,
  FEE_CONFIG,
  formatPKR,
  getDiscountedFee,
  type Course,
} from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';

interface FeesScreenProps {
  language: Language;
  isPro: boolean;
  onTogglePro: (next: boolean) => void;
  onSelectCourse: (course: Course) => void;
}

export function FeesScreen({
  language,
  isPro,
  onTogglePro,
  onSelectCourse,
}: FeesScreenProps) {
  const isUrdu = language === 'ur';
  const t = UI_COPY[language].fees;
  const tc = UI_COPY[language].courses;
  const perks = isUrdu ? FEE_CONFIG.proPerksUr : FEE_CONFIG.proPerks;

  return (
    <div className="space-y-6 pb-6">
      <header className="space-y-1">
        <h1 className="text-2xl min-[900px]:text-3xl font-extrabold text-[#14163A] dark:text-white">
          {t.title}
        </h1>
        <p className="text-sm text-[#14163A]/75 dark:text-slate-300">{t.subtitle}</p>
      </header>

      {/* Top Fee Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/8 dark:border-white/10 space-y-1.5">
          <p className="text-xs font-semibold text-[#2B2F8F] dark:text-[#F5B700]">
            {t.admissionCardTitle}
          </p>
          <p className="text-3xl font-extrabold text-[#14163A] dark:text-white tabular-nums">
            {formatPKR(FEE_CONFIG.admissionFee)}
          </p>
          <p className="text-sm text-[#14163A]/70 dark:text-slate-300">
            {t.admissionCardDesc}
          </p>
        </div>

        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-6 shadow-sm border border-[#14163A]/8 dark:border-white/10 space-y-1.5">
          <p className="text-xs font-semibold text-[#0FA89A]">{t.monthlyRangeTitle}</p>
          <p className="text-3xl font-extrabold text-[#14163A] dark:text-white tabular-nums">
            {isPro ? 'Rs 4,000 – 8,000' : 'Rs 5,000 – 10,000'}
          </p>
          <p className="text-sm text-[#14163A]/70 dark:text-slate-300">
            {t.monthlyRangeDesc}
          </p>
        </div>
      </div>

      {/* Rising Star Pro Card */}
      <section
        aria-labelledby="pro-plan-title"
        className="rounded-[18px] bg-gradient-to-br from-[#14163A] to-[#2B2F8F] text-white p-6 min-[900px]:p-7 shadow-md space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F5B700]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t.proBadge}</span>
            </div>
            <h2 id="pro-plan-title" className="text-2xl font-extrabold">
              {t.proTitle} ·{' '}
              <span className="text-[#F5B700] tabular-nums">
                {formatPKR(FEE_CONFIG.proMonthlyFee)} {tc.perMonth}
              </span>
            </h2>
            <p className="text-sm text-white/85 max-w-2xl leading-relaxed">{t.proDesc}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={isPro}
              aria-label={t.proToggleLabel}
              onClick={() => onTogglePro(!isPro)}
              className={`min-h-[44px] px-4 py-2 rounded-xl font-bold text-sm transition inline-flex items-center gap-3 ${
                isPro
                  ? 'bg-[#0FA89A] text-white'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <span>{t.proToggleLabel}</span>
              <span
                aria-hidden="true"
                className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                  isPro ? 'bg-white/30 justify-end' : 'bg-black/30 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </span>
            </button>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 min-[900px]:grid-cols-3 gap-2.5 pt-2 border-t border-white/15">
          {perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2 text-xs text-white/90">
              <Check className="w-4 h-4 text-[#0FA89A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs font-medium text-[#F5B700]">
          {isPro ? t.proActiveText : t.proInactiveText}
        </p>
      </section>

      {/* Complete Course Fee Schedule */}
      <section className="rounded-[18px] bg-white dark:bg-[#16183A] shadow-sm border border-[#14163A]/8 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-[#14163A]/10 dark:border-white/10 text-xs font-semibold text-[#14163A]/65 dark:text-slate-400">
                <th className="py-3.5 px-5 text-start">{t.tableCourse}</th>
                <th className="py-3.5 px-4 text-start">{t.tableDuration}</th>
                <th className="py-3.5 px-4 text-end">{t.tableMonthly}</th>
                <th className="py-3.5 px-5 text-end">{t.tableDueAtAdmission}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14163A]/8 dark:divide-white/10 text-sm">
              {COURSES.map((course) => {
                const discounted = getDiscountedFee(course.monthlyFee, isPro);
                const proFee = isPro ? FEE_CONFIG.proMonthlyFee : 0;
                const dueAtAdmission = FEE_CONFIG.admissionFee + discounted + proFee;
                const durationLabel = `${course.durationMonths} ${
                  course.durationMonths === 1 ? tc.month : tc.months
                }`;

                return (
                  <tr
                    key={course.id}
                    onClick={() => onSelectCourse(course)}
                    className="hover:bg-[#F6F5FB]/80 dark:hover:bg-white/5 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-[#14163A] dark:text-white">
                      <span className="me-2" aria-hidden="true">
                        {course.emoji}
                      </span>
                      {isUrdu ? course.nameUr : course.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#14163A]/75 dark:text-slate-300 tabular-nums whitespace-nowrap">
                      {durationLabel}
                    </td>
                    <td className="py-3.5 px-4 text-end tabular-nums whitespace-nowrap">
                      {isPro && (
                        <span className="text-xs line-through text-[#14163A]/45 dark:text-slate-400 me-2">
                          {formatPKR(course.monthlyFee)}
                        </span>
                      )}
                      <span className="font-bold text-[#2B2F8F] dark:text-[#F5B700]">
                        {formatPKR(discounted)}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-end font-bold text-[#0FA89A] tabular-nums whitespace-nowrap">
                      {formatPKR(dueAtAdmission)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
