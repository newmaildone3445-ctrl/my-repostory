import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Phone,
  PlayCircle,
  ZoomIn,
} from 'lucide-react';
import {
  ACADEMY_GALLERY,
  ACADEMY_INFO,
  ACADEMY_VIDEOS,
  COURSES,
  FEE_CONFIG,
  formatPKR,
  getDiscountedFee,
  type Course,
} from '../data/academyData';
import { UI_COPY, type Language } from '../data/i18n';
import { GalleryVisual, MediaImage } from './AcademyPosters';
import { LightboxModal } from './LightboxModal';

interface HomeScreenProps {
  language: Language;
  isPro: boolean;
  onNavigate: (tab: 'home' | 'courses' | 'fees' | 'apply' | 'settings') => void;
  onSelectCourse: (course: Course) => void;
}

export function HomeScreen({
  language,
  isPro,
  onNavigate,
  onSelectCourse,
}: HomeScreenProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isUrdu = language === 'ur';
  const t = UI_COPY[language];
  const popularCourses = COURSES.filter((c) => c.popular);

  return (
    <div className="space-y-8 pb-6">
      {/* Hero Banner */}
      <section className="relative rounded-[18px] overflow-hidden shadow-md min-h-[340px] min-[900px]:min-h-[380px] flex items-end">
        <MediaImage
          src="/src/assets/images/academy_classroom_hero_1796283636123.jpg"
          alt="Rising Star Computer Academy classroom in Rahim Yar Khan"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#14163A] via-[#14163A]/80 to-[#2B2F8F]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full p-6 min-[900px]:p-10 space-y-4 text-white">
          <p className="text-xs font-semibold tracking-wide text-[#F5B700]">
            {t.hero.badge}
          </p>
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl min-[900px]:text-4xl font-extrabold tracking-tight leading-tight text-balance">
              {t.hero.title}
            </h1>
            <p className="text-base min-[900px]:text-lg font-medium text-white/95">
              {t.hero.subtitle}
            </p>
            <p className="text-sm text-white/80 leading-relaxed">{t.hero.lead}</p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('apply')}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F5B700] text-[#14163A] font-bold text-sm hover:brightness-95 active:scale-[0.99] transition whitespace-nowrap inline-flex items-center gap-2"
            >
              <span>{t.hero.applyCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>

            <a
              href={`tel:${ACADEMY_INFO.primaryPhone}`}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white font-semibold text-sm transition whitespace-nowrap inline-flex items-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F5B700]" aria-hidden="true" />
              <span>{t.hero.callCta}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3 Stat Cards */}
      <section aria-label="Academy key highlights" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-5 shadow-sm border border-[#14163A]/8 dark:border-white/10">
          <p className="text-xs font-medium text-[#14163A]/65 dark:text-slate-400">
            {t.stats.coursesLabel}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#14163A] dark:text-white tabular-nums">
            {t.stats.coursesValue}
          </p>
        </div>

        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-5 shadow-sm border border-[#14163A]/8 dark:border-white/10">
          <p className="text-xs font-medium text-[#14163A]/65 dark:text-slate-400">
            {t.stats.admissionLabel}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
            {formatPKR(FEE_CONFIG.admissionFee)}
          </p>
        </div>

        <div className="rounded-[18px] bg-white dark:bg-[#16183A] p-5 shadow-sm border border-[#14163A]/8 dark:border-white/10">
          <p className="text-xs font-medium text-[#14163A]/65 dark:text-slate-400">
            {t.stats.modeLabel}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0FA89A]">
            {t.stats.modeValue}
          </p>
        </div>
      </section>

      {/* Watch Rising Star Videos */}
      <section aria-labelledby="watch-rising-star-heading" className="space-y-4">
        <div>
          <h2
            id="watch-rising-star-heading"
            className="text-xl font-bold text-[#14163A] dark:text-white flex items-center gap-2"
          >
            <PlayCircle className="w-5 h-5 text-[#2B2F8F] dark:text-[#F5B700]" aria-hidden="true" />
            <span>{t.sections.watchTitle}</span>
          </h2>
          <p className="text-sm text-[#14163A]/70 dark:text-slate-300 mt-0.5">
            {t.sections.watchSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACADEMY_VIDEOS.map((video) => (
            <article
              key={video.id}
              className="rounded-[18px] bg-white dark:bg-[#16183A] overflow-hidden shadow-sm border border-[#14163A]/8 dark:border-white/10"
            >
              <div className="aspect-video bg-[#14163A] relative">
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={isUrdu ? video.titleUr : video.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#14163A] dark:text-white">
                    {isUrdu ? video.titleUr : video.title}
                  </h3>
                  <span className="text-xs font-medium text-[#14163A]/60 dark:text-slate-400 tabular-nums">
                    {video.duration}
                  </span>
                </div>
                <p className="text-xs text-[#14163A]/70 dark:text-slate-300 leading-relaxed">
                  {isUrdu ? video.captionUr : video.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section aria-labelledby="popular-courses-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="popular-courses-heading"
              className="text-xl font-bold text-[#14163A] dark:text-white"
            >
              {t.sections.popularTitle}
            </h2>
            <p className="text-sm text-[#14163A]/70 dark:text-slate-300 mt-0.5">
              {t.sections.popularSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-[#2B2F8F] dark:text-[#F5B700] hover:bg-[#2B2F8F]/8 dark:hover:bg-white/10 transition whitespace-nowrap inline-flex items-center gap-1.5"
          >
            <span>{t.sections.viewAllCourses}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 min-[900px]:grid-cols-3 gap-4">
          {popularCourses.map((course) => {
            const fee = getDiscountedFee(course.monthlyFee, isPro);
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course)}
                className="text-start rounded-[18px] bg-white dark:bg-[#16183A] p-5 shadow-sm border border-[#14163A]/8 dark:border-white/10 hover:border-[#2B2F8F]/40 dark:hover:border-[#F5B700]/50 transition flex flex-col justify-between gap-4 min-h-[168px]"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0"
                    style={{ backgroundColor: course.iconBgLight }}
                    aria-hidden="true"
                  >
                    {course.emoji}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#14163A] dark:text-white leading-snug">
                      {isUrdu ? course.nameUr : course.name}
                    </h3>
                    <p className="text-xs text-[#14163A]/65 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {isUrdu ? course.shortDescUr : course.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#14163A]/8 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#14163A]/65 dark:text-slate-400 tabular-nums">
                    {course.durationMonths} {t.courses.months}
                  </span>
                  <span className="font-bold text-sm text-[#2B2F8F] dark:text-[#F5B700] tabular-nums">
                    {formatPKR(fee)} {t.courses.perMonth}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inside the Academy Gallery */}
      <section aria-labelledby="gallery-heading" className="space-y-4">
        <div>
          <h2 id="gallery-heading" className="text-xl font-bold text-[#14163A] dark:text-white">
            {t.sections.galleryTitle}
          </h2>
          <p className="text-sm text-[#14163A]/70 dark:text-slate-300 mt-0.5">
            {t.sections.gallerySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 min-[900px]:grid-cols-3 gap-4">
          {ACADEMY_GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${isUrdu ? item.titleUr : item.title} in lightbox`}
              className="group relative rounded-[18px] overflow-hidden bg-white dark:bg-[#16183A] shadow-sm border border-[#14163A]/8 dark:border-white/10 aspect-[4/3] text-start focus-visible:ring-2 focus-visible:ring-[#F5B700]"
            >
              <GalleryVisual item={item} isUrdu={isUrdu} />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C0D24]/90 via-[#0C0D24]/55 to-transparent p-3 pt-8 flex items-end justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#F5B700] truncate">
                    {isUrdu ? item.categoryUr : item.category}
                  </p>
                  <p className="text-xs font-semibold text-white truncate">
                    {isUrdu ? item.titleUr : item.title}
                  </p>
                </div>
                <ZoomIn
                  className="w-4 h-4 text-white/90 shrink-0 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Visit Us Card */}
      <section
        aria-labelledby="visit-us-heading"
        className="rounded-[18px] bg-[#14163A] text-white p-6 min-[900px]:p-8 shadow-md flex flex-col min-[900px]:flex-row min-[900px]:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-xl">
          <h2 id="visit-us-heading" className="text-xl font-bold">
            {t.sections.visitTitle}
          </h2>
          <p className="text-sm text-white/90 flex items-start gap-2 leading-relaxed">
            <MapPin className="w-4 h-4 text-[#F5B700] shrink-0 mt-1" aria-hidden="true" />
            <span>{isUrdu ? ACADEMY_INFO.addressUr : ACADEMY_INFO.address}</span>
          </p>
          <p className="text-xs text-white/75 tabular-nums">
            {ACADEMY_INFO.primaryPhone} · {ACADEMY_INFO.secondaryPhone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={ACADEMY_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>{t.sections.openMap}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`tel:${ACADEMY_INFO.primaryPhone}`}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F5B700] text-[#14163A] text-sm font-bold hover:brightness-95 transition inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t.sections.callNow}</span>
          </a>
        </div>
      </section>

      <LightboxModal
        items={ACADEMY_GALLERY}
        activeIndex={lightboxIndex}
        isUrdu={isUrdu}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
