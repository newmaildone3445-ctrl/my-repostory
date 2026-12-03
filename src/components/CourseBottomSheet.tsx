import React, { useEffect } from 'react';
import { AlertTriangle, Check, Clock, X } from 'lucide-react';
import {
  FEE_CONFIG,
  formatPKR,
  getDiscountedFee,
  type Course,
} from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';

interface CourseBottomSheetProps {
  course: Course | null;
  isPro: boolean;
  language: Language;
  onClose: () => void;
  onApplyCourse: (courseId: string) => void;
}

export function CourseBottomSheet({
  course,
  isPro,
  language,
  onClose,
  onApplyCourse,
}: CourseBottomSheetProps) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [course, onClose]);

  if (!course) return null;

  const isUrdu = language === 'ur';
  const t = UI_COPY[language].courses;
  const title = isUrdu ? course.nameUr : course.name;
  const description = isUrdu ? course.fullDescUr : course.fullDesc;
  const highlights = isUrdu ? course.highlightsUr : course.highlights;
  const riskNote = isUrdu ? course.riskNoteUr : course.riskNote;

  const discountedMonthly = getDiscountedFee(course.monthlyFee, isPro);
  const durationLabel = `${course.durationMonths} ${
    course.durationMonths === 1 ? t.month : t.months
  }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-sheet-title"
      className="fixed inset-0 z-50 bg-[#0C0D24]/60 backdrop-blur-sm flex items-end min-[900px]:items-center justify-center p-0 min-[900px]:p-6"
      onClick={onClose}
    >
      <div
        className="w-full min-[900px]:max-w-lg rounded-t-[24px] min-[900px]:rounded-[18px] bg-white dark:bg-[#16183A] shadow-2xl border border-[#14163A]/10 dark:border-white/10 max-h-[90vh] flex flex-col overflow-hidden animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="min-[900px]:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#14163A]/20 dark:bg-white/25" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-4 pb-3 border-b border-[#14163A]/10 dark:border-white/10">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ backgroundColor: course.iconBgLight }}
              aria-hidden="true"
            >
              {course.emoji}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#2B2F8F] dark:text-[#F5B700]">
                {course.category} · {durationLabel}
              </p>
              <h2
                id="course-sheet-title"
                className="text-lg font-bold text-[#14163A] dark:text-white leading-snug"
              >
                {title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#14163A]/70 dark:text-slate-300 hover:bg-[#F6F5FB] dark:hover:bg-white/10 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          <p className="text-sm leading-relaxed text-[#14163A]/85 dark:text-slate-200">
            {description}
          </p>

          {riskNote && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-500/30 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{riskNote}</p>
            </div>
          )}

          {/* Fee & duration breakdown */}
          <div className="rounded-2xl bg-[#F6F5FB] dark:bg-[#0C0D24] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#14163A]/75 dark:text-slate-300 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#2B2F8F] dark:text-[#F5B700]" aria-hidden="true" />
                {t.durationLabel}
              </span>
              <span className="font-semibold text-[#14163A] dark:text-white tabular-nums">
                {durationLabel}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#14163A]/75 dark:text-slate-300">{t.admissionFeeLabel}</span>
              <span className="font-semibold text-[#14163A] dark:text-white tabular-nums">
                {formatPKR(FEE_CONFIG.admissionFee)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm pt-2 border-t border-[#14163A]/10 dark:border-white/10">
              <span className="text-[#14163A]/75 dark:text-slate-300">{t.monthlyFeeLabel}</span>
              <div className="text-end">
                {isPro && (
                  <span className="text-xs line-through text-[#14163A]/45 dark:text-slate-400 me-2 tabular-nums">
                    {formatPKR(course.monthlyFee)}
                  </span>
                )}
                <span className="font-bold text-base text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
                  {formatPKR(discountedMonthly)} {t.perMonth}
                </span>
                {isPro && (
                  <p className="text-[11px] font-medium text-[#0FA89A]">{t.proApplied}</p>
                )}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#14163A]/60 dark:text-slate-400">
              {t.whatsIncluded}
            </h3>
            <ul className="space-y-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[#14163A]/85 dark:text-slate-200"
                >
                  <Check className="w-4 h-4 text-[#0FA89A] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky action footer */}
        <div className="p-5 border-t border-[#14163A]/10 dark:border-white/10 bg-white dark:bg-[#16183A]">
          <button
            type="button"
            onClick={() => onApplyCourse(course.id)}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#F5B700] text-[#14163A] font-bold text-sm hover:brightness-95 active:scale-[0.99] transition whitespace-nowrap"
          >
            {t.applyForCourse}
          </button>
        </div>
      </div>
    </div>
  );
}
