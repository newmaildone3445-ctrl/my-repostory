import React, { useMemo, useState } from 'react';
import { AlertTriangle, ChevronRight } from 'lucide-react';
import {
  COURSES,
  formatPKR,
  getDiscountedFee,
  type Course,
  type CourseCategory,
} from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';

interface CoursesScreenProps {
  language: Language;
  isPro: boolean;
  onSelectCourse: (course: Course) => void;
}

type FilterOption = 'All' | CourseCategory;

export function CoursesScreen({
  language,
  isPro,
  onSelectCourse,
}: CoursesScreenProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const isUrdu = language === 'ur';
  const t = UI_COPY[language].courses;

  const filterButtons: { value: FilterOption; label: string }[] = [
    { value: 'All', label: t.categories.all },
    { value: 'Computer skills', label: t.categories.computer },
    { value: 'Online income', label: t.categories.income },
    { value: 'English', label: t.categories.english },
  ];

  const filteredCourses = useMemo(() => {
    if (activeCategory === 'All') return COURSES;
    return COURSES.filter((course) => course.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-6 pb-6">
      <header className="space-y-1">
        <h1 className="text-2xl min-[900px]:text-3xl font-extrabold text-[#14163A] dark:text-white">
          {t.title}
        </h1>
        <p className="text-sm text-[#14163A]/75 dark:text-slate-300">{t.subtitle}</p>
      </header>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Course categories"
        className="flex flex-wrap items-center gap-2"
      >
        {filterButtons.map((btn) => {
          const active = activeCategory === btn.value;
          return (
            <button
              key={btn.value}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveCategory(btn.value)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                active
                  ? 'bg-[#2B2F8F] text-white shadow-sm dark:bg-[#F5B700] dark:text-[#14163A]'
                  : 'bg-white dark:bg-[#16183A] text-[#14163A]/80 dark:text-slate-200 border border-[#14163A]/10 dark:border-white/10 hover:border-[#2B2F8F]/40'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-8 text-center text-sm text-[#14163A]/70 dark:text-slate-300">
          No courses found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[900px]:grid-cols-3 gap-4">
          {filteredCourses.map((course) => {
            const fee = getDiscountedFee(course.monthlyFee, isPro);
            const durationText = `${course.durationMonths} ${
              course.durationMonths === 1 ? t.month : t.months
            }`;

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course)}
                className="group text-start rounded-[18px] bg-white dark:bg-[#16183A] p-5 shadow-sm border border-[#14163A]/8 dark:border-white/10 hover:border-[#2B2F8F]/45 dark:hover:border-[#F5B700]/55 transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                      style={{ backgroundColor: course.iconBgLight }}
                      aria-hidden="true"
                    >
                      {course.emoji}
                    </div>
                    <span className="text-xs font-medium text-[#14163A]/60 dark:text-slate-400">
                      {course.category} · <span className="tabular-nums">{durationText}</span>
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-[#14163A] dark:text-white leading-snug group-hover:text-[#2B2F8F] dark:group-hover:text-[#F5B700] transition-colors">
                      {isUrdu ? course.nameUr : course.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#14163A]/70 dark:text-slate-300 leading-relaxed">
                      {isUrdu ? course.shortDescUr : course.shortDesc}
                    </p>
                  </div>

                  {course.riskNote && (
                    <p className="text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-1.5 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isUrdu
                          ? 'مالیاتی خطرے کی آگاہی شامل ہے'
                          : 'Includes financial risk notice'}
                      </span>
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#14163A]/8 dark:border-white/10 flex items-center justify-between gap-2">
                  <div>
                    {isPro && (
                      <span className="text-[11px] line-through text-[#14163A]/45 dark:text-slate-400 me-1.5 tabular-nums">
                        {formatPKR(course.monthlyFee)}
                      </span>
                    )}
                    <span className="text-sm font-extrabold text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
                      {formatPKR(fee)} {t.perMonth}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#0FA89A] inline-flex items-center gap-0.5">
                    <span>{t.detailsCta}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
