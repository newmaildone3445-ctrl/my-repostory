import React, { useState } from 'react';
import { Award, GraduationCap, MapPin, Phone, TrendingUp } from 'lucide-react';
import { ACADEMY_INFO, type GalleryItem } from '../data/academyData';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function MediaImage({ src, alt, className = '', loading = 'lazy' }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14163A] to-[#2B2F8F] text-white p-4 text-center ${className}`}
      >
        <GraduationCap className="w-8 h-8 text-[#F5B700] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium opacity-90">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface GalleryVisualProps {
  item: GalleryItem;
  isExpanded?: boolean;
  isUrdu?: boolean;
}

export function GalleryVisual({ item, isExpanded = false, isUrdu = false }: GalleryVisualProps) {
  if (item.type === 'photo' && item.imageSrc) {
    return (
      <MediaImage
        src={item.imageSrc}
        alt={isUrdu ? item.titleUr : item.title}
        loading={isExpanded ? 'eager' : 'lazy'}
        className="w-full h-full object-cover"
      />
    );
  }

  if (item.type === 'poster-admissions') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#14163A] via-[#1E225D] to-[#2B2F8F] text-white p-5 flex flex-col justify-between select-none relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-wide text-[#F5B700]">
            ADMISSIONS OPEN
          </span>
          <span className="text-[11px] text-white/80">RYK · Online &amp; Campus</span>
        </div>

        <div className="my-auto py-3 space-y-2">
          <p className="text-xs text-[#0FA89A] font-semibold">Learn skills that grow your career</p>
          <h4 className={`${isExpanded ? 'text-2xl' : 'text-lg'} font-extrabold leading-tight`}>
            Rising Star Computer Academy
          </h4>
          <p className="text-xs text-white/85 leading-relaxed">
            AI · Web Design · Graphic Design · E-commerce · Trading · English Language
          </p>
          <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#F5B700] tabular-nums">
            <span>Admission: Rs 2,000</span>
            <span>Monthly: Rs 5,000 – 10,000</span>
          </div>
        </div>

        <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2 text-[11px] text-white/90">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#F5B700] shrink-0" aria-hidden="true" />
            <span className="truncate">{ACADEMY_INFO.addressShort}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#F5B700] shrink-0 tabular-nums">
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            {ACADEMY_INFO.primaryPhone}
          </span>
        </div>
      </div>
    );
  }

  if (item.type === 'poster-certificate') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1B1F52] to-[#14163A] text-white p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#F5B700]">GRADUATION HONORS</span>
          <Award className="w-5 h-5 text-[#F5B700]" aria-hidden="true" />
        </div>

        <div className="my-auto py-3 rounded-xl border border-[#F5B700]/45 bg-white/5 p-4 text-center space-y-1.5">
          <p className="text-[11px] tracking-wide text-white/75">CERTIFICATE OF COMPLETION</p>
          <p className={`${isExpanded ? 'text-xl' : 'text-base'} font-bold text-white`}>
            Rising Star Computer Academy
          </p>
          <p className="text-xs text-[#F5B700] font-medium">
            M.Phil (Computer) Supervised Practical Tracks
          </p>
          <p className="text-[11px] text-white/80">
            Awarded to graduates of Office, Design, AI, Web &amp; Freelancing
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-white/80">
          <span>Satellite Town, RYK</span>
          <span className="text-[#0FA89A] font-semibold">Verified Academy Record</span>
        </div>
      </div>
    );
  }

  if (item.type === 'poster-trading') {
    return (
      <div className="w-full h-full bg-[#101233] text-white p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#F5B700]">3-MONTH PROGRAM</span>
          <TrendingUp className="w-5 h-5 text-[#0FA89A]" aria-hidden="true" />
        </div>

        <div className="my-auto py-2 space-y-2.5">
          <h4 className={`${isExpanded ? 'text-2xl' : 'text-lg'} font-extrabold leading-tight`}>
            Professional Trading
          </h4>
          {/* Clean SVG candlestick illustration */}
          <svg
            viewBox="0 0 240 72"
            className="w-full h-16"
            aria-hidden="true"
          >
            <line x1="0" y1="60" x2="240" y2="60" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <line x1="25" y1="36" x2="25" y2="56" stroke="#F5B700" strokeWidth="2" />
            <rect x="20" y="40" width="10" height="12" rx="1.5" fill="#F5B700" />
            <line x1="55" y1="28" x2="55" y2="52" stroke="#0FA89A" strokeWidth="2" />
            <rect x="50" y="33" width="10" height="14" rx="1.5" fill="#0FA89A" />
            <line x1="85" y1="32" x2="85" y2="54" stroke="#F5B700" strokeWidth="2" />
            <rect x="80" y="36" width="10" height="11" rx="1.5" fill="#F5B700" />
            <line x1="115" y1="18" x2="115" y2="44" stroke="#0FA89A" strokeWidth="2" />
            <rect x="110" y="23" width="10" height="15" rx="1.5" fill="#0FA89A" />
            <line x1="145" y1="20" x2="145" y2="42" stroke="#F5B700" strokeWidth="2" />
            <rect x="140" y="24" width="10" height="10" rx="1.5" fill="#F5B700" />
            <line x1="175" y1="10" x2="175" y2="34" stroke="#0FA89A" strokeWidth="2" />
            <rect x="170" y="14" width="10" height="14" rx="1.5" fill="#0FA89A" />
            <line x1="205" y1="6" x2="205" y2="28" stroke="#0FA89A" strokeWidth="2" />
            <rect x="200" y="10" width="10" height="13" rx="1.5" fill="#0FA89A" />
          </svg>
          <p className="text-xs text-white/85">
            Chart structure · Price action · Strict stop-loss &amp; risk discipline
          </p>
          <p className="text-[10px] text-amber-200/90 leading-snug">
            Educational training only; markets involve financial risk with no guaranteed returns.
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#F5B700] font-semibold tabular-nums">
          <span>Rs 10,000 / month</span>
          <span>{ACADEMY_INFO.primaryPhone}</span>
        </div>
      </div>
    );
  }

  // Urdu poster
  return (
    <div
      dir="rtl"
      className="w-full h-full bg-gradient-to-br from-[#2B2F8F] via-[#1B1F5E] to-[#14163A] text-white p-5 flex flex-col justify-between select-none text-right"
    >
      <div className="flex items-center justify-between text-[11px] text-[#F5B700] font-semibold">
        <span>داخلے جاری ہیں</span>
        <span>آن لائن اور آن کیمپس</span>
      </div>

      <div className="my-auto py-3 space-y-2">
        <h4
          style={{ fontFamily: '"Noto Nastaliq Urdu", "Poppins", sans-serif' }}
          className={`${isExpanded ? 'text-2xl' : 'text-lg'} font-bold leading-loose text-white`}
        >
          رائزنگ اسٹار کمپیوٹر اکیڈمی
        </h4>
        <p className="text-xs text-white/85 leading-relaxed">
          ایم فل (کمپیوٹر) انسٹرکٹر اور ماہر اساتذہ کی زیر نگرانی عملی کمپیوٹر، اے آئی، گرافک ڈیزائن، ویب ڈیزائن، فری لانسنگ اور انگلش کورسز۔
        </p>
      </div>

      <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-[#F5B700]">
        <span>{ACADEMY_INFO.addressUr}</span>
        <span dir="ltr" className="font-semibold tabular-nums">
          {ACADEMY_INFO.primaryPhone}
        </span>
      </div>
    </div>
  );
}
