'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '@/data/projects';

interface GalleryLightboxProps {
  isOpen: boolean;
  projectTitle: string;
  projectIndex: string;
  screenshots: ProjectScreenshot[];
  initialIndex: number;
  onClose: () => void;
}

export default function GalleryLightbox(props: GalleryLightboxProps) {
  const { isOpen, projectTitle, initialIndex, screenshots } = props;
  const activeShot = screenshots[initialIndex] ?? screenshots[0];

  return (
    <AnimatePresence>
      {isOpen && activeShot && (
        <GalleryLightboxContent
          key={`${projectTitle}-${initialIndex}`}
          {...props}
        />
      )}
    </AnimatePresence>
  );
}

function GalleryLightboxContent({
  projectTitle,
  projectIndex,
  screenshots,
  initialIndex,
  onClose,
}: GalleryLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  } | null>(null);
  const justDraggedRef = useRef(false);

  const total = screenshots.length;
  const safeIndex = total > 0 ? Math.min(Math.max(currentIndex, 0), total - 1) : 0;
  const activeShot = screenshots[safeIndex];

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    dragRef.current = null;
  }, []);

  const clampPan = useCallback((x: number, y: number, targetZoom: number) => {
    const img = imgRef.current;
    if (!img || targetZoom <= 1) return { x: 0, y: 0 };
    const maxX = ((targetZoom - 1) * img.offsetWidth) / 2;
    const maxY = ((targetZoom - 1) * img.offsetHeight) / 2;
    return {
      x: Math.min(Math.max(x, -maxX), maxX),
      y: Math.min(Math.max(y, -maxY), maxY),
    };
  }, []);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    resetZoom();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total, resetZoom]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    resetZoom();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total, resetZoom]);

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx === safeIndex || idx < 0 || idx >= total) return;
      resetZoom();
      setDirection(idx > safeIndex ? 1 : -1);
      setCurrentIndex(idx);
    },
    [safeIndex, total, resetZoom]
  );

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, []);

  // Keyboard navigation: Left / Right / Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, goNext, goPrev]);

  // Keep active thumbnail visible in horizontal strip
  useEffect(() => {
    const activeThumb = thumbRefs.current[safeIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [safeIndex]);

  // Mobile touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoom > 1 || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoom > 1 || !touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleImageWheel = (e: React.WheelEvent<HTMLImageElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    const nextZoom = Math.min(Math.max(zoom + delta, 1), 3);
    if (nextZoom <= 1) {
      resetZoom();
      return;
    }
    const img = imgRef.current;
    if (img && zoom === 1) {
      const rect = img.getBoundingClientRect();
      const offsetX = e.clientX - (rect.left + rect.width / 2);
      const offsetY = e.clientY - (rect.top + rect.height / 2);
      setPan(clampPan(-offsetX * (nextZoom - 1), -offsetY * (nextZoom - 1), nextZoom));
    } else {
      setPan((prev) => clampPan(prev.x, prev.y, nextZoom));
    }
    setZoom(nextZoom);
  };

  const handleImagePointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      moved: false,
    };
    if (zoom > 1) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
    }
  };

  const handleImagePointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    if (zoom > 1 && dragRef.current.moved) {
      setPan(
        clampPan(
          dragRef.current.startPanX + dx,
          dragRef.current.startPanY + dy,
          zoom
        )
      );
    }
  };

  const handleImagePointerUp = (e: React.PointerEvent<HTMLImageElement>) => {
    if (zoom > 1 && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);

    if (dragRef.current && dragRef.current.moved) {
      justDraggedRef.current = true;
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 0);
    } else if (dragRef.current && !dragRef.current.moved) {
      if (zoom > 1) {
        resetZoom();
      } else {
        const targetZoom = 2.2;
        const img = imgRef.current;
        if (img) {
          const rect = img.getBoundingClientRect();
          const offsetX = e.clientX - (rect.left + rect.width / 2);
          const offsetY = e.clientY - (rect.top + rect.height / 2);
          setPan(
            clampPan(
              -offsetX * (targetZoom - 1),
              -offsetY * (targetZoom - 1),
              targetZoom
            )
          );
        }
        setZoom(targetZoom);
      }
    }
    dragRef.current = null;
  };

  if (!activeShot) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot gallery`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#0d0e0d]/92 backdrop-blur-md flex flex-col select-none"
    >
      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-3.5 border-b border-white/10 bg-[#131412]/85 shrink-0"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-bold text-primary-container shrink-0">
            {projectIndex}
          </span>
          <h2 className="font-display text-base sm:text-lg font-semibold text-on-surface uppercase tracking-tight truncate">
            {projectTitle}
          </h2>
          {activeShot.caption && (
            <>
              <span className="hidden md:inline text-outline-variant" aria-hidden="true">
                ·
              </span>
              <span className="hidden md:inline font-sans text-sm text-secondary truncate">
                {activeShot.caption}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span
            aria-live="polite"
            className="font-mono text-xs sm:text-[13px] font-medium text-on-surface bg-surface-card border border-white/10 px-3 py-1.5 rounded-sm tabular-nums whitespace-nowrap"
          >
            {safeIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="inline-flex items-center justify-center w-11 h-11 bg-surface-card hover:bg-surface-high text-on-surface hover:text-primary border border-white/15 hover:border-primary-container/60 rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Main Centered Screenshot Stage (click outside image closes) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => {
          if (justDraggedRef.current) {
            justDraggedRef.current = false;
            return;
          }
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-16 lg:px-24 py-4 sm:py-6 overflow-hidden cursor-zoom-out"
      >
        {/* Previous Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous screenshot"
            className="absolute left-2 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#171816]/90 hover:bg-[#1f201e] text-on-surface hover:text-primary border border-white/15 hover:border-primary-container/60 rounded-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Image Wrapper preserving natural aspect ratio */}
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeShot.id}
              initial={{ opacity: 0, x: direction * 20, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -direction * 20, scale: 0.985 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  onClose();
                }
              }}
              className="max-w-full max-h-full flex flex-col items-center justify-center cursor-default"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={activeShot.src}
                alt={activeShot.alt}
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                onWheel={handleImageWheel}
                onPointerDown={handleImagePointerDown}
                onPointerMove={handleImagePointerMove}
                onPointerUp={handleImagePointerUp}
                onPointerCancel={handleImagePointerUp}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  touchAction: zoom > 1 ? 'none' : 'pan-y',
                }}
                className={`max-w-full max-h-[calc(100dvh-13.5rem)] w-auto h-auto object-contain rounded-sm border border-white/15 bg-[#111210] shadow-2xl ${
                  zoom > 1
                    ? isDragging
                      ? 'cursor-grabbing'
                      : 'cursor-grab'
                    : 'cursor-zoom-in'
                }`}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next screenshot"
            className="absolute right-2 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#171816]/90 hover:bg-[#1f201e] text-on-surface hover:text-primary border border-white/15 hover:border-primary-container/60 rounded-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </motion.div>

      {/* Caption (Mobile) + Thumbnail Strip Footer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="shrink-0 border-t border-white/10 bg-[#131412]/90 px-4 sm:px-6 lg:px-10 py-3"
      >
        {activeShot.caption && (
          <p className="md:hidden font-sans text-xs text-secondary text-center mb-2 truncate">
            {activeShot.caption}
          </p>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto thumb-scrollbar pb-1">
            {screenshots.map((shot, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={shot.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`View screenshot ${idx + 1} of ${total}: ${shot.alt}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative shrink-0 h-12 sm:h-14 w-20 sm:w-24 rounded-sm overflow-hidden border transition-all cursor-pointer ${
                    isActive
                      ? 'border-primary-container ring-1 ring-primary-container opacity-100 scale-[1.02]'
                      : 'border-white/15 opacity-55 hover:opacity-90 hover:border-white/35'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-full object-cover object-top"
                  />
                  <span
                    className={`absolute bottom-0.5 right-1 font-mono text-[9px] px-1 rounded-[2px] tabular-nums ${
                      isActive
                        ? 'bg-primary-container text-on-primary font-bold'
                        : 'bg-black/75 text-on-surface-variant'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden sm:flex items-center justify-between mt-1.5 text-[10px] font-mono text-outline uppercase tracking-wider">
          <span>Use ← / → Arrow Keys to Navigate · Esc or Click Backdrop to Close</span>
          <span>{activeShot.alt}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
