import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/academyData';
import { GalleryVisual } from './AcademyPosters';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  isUrdu: boolean;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  isUrdu,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  const title = isUrdu ? current.titleUr : current.title;
  const caption = isUrdu ? current.captionUr : current.caption;
  const category = isUrdu ? current.categoryUr : current.category;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#0C0D24]/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full rounded-[18px] bg-white dark:bg-[#16183A] shadow-2xl overflow-hidden animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#14163A]/10 dark:border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#2B2F8F] dark:text-[#F5B700]">{category}</p>
            <h3 className="text-base font-bold text-[#14163A] dark:text-white truncate">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#14163A] dark:text-white hover:bg-[#F6F5FB] dark:hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#0C0D24] aspect-[4/3] max-h-[65vh] w-full overflow-hidden">
          <GalleryVisual item={current} isExpanded isUrdu={isUrdu} />

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous gallery item"
            className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#14163A]/80 text-white hover:bg-[#14163A] transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
            aria-label="Next gallery item"
            className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#14163A]/80 text-white hover:bg-[#14163A] transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#14163A]/80 dark:text-slate-300">{caption}</p>
          <span className="text-xs font-medium text-[#14163A]/60 dark:text-slate-400 tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
