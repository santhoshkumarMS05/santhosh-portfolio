import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImage from './SafeImage.jsx';

/**
 * Full-screen image viewer. Mount it only while open:
 *   {gallery && <Lightbox {...gallery} onClose={() => setGallery(null)} />}
 * images: [{ name, ext, caption }]
 */
export default function Lightbox({ title, images, startIndex = 0, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const indexRef = useRef(startIndex);
  indexRef.current = index;
  const count = images.length;

  const goTo = useCallback(
    (i, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const target = ((i % count) + count) % count;
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: target * track.clientWidth, behavior: smooth && !reduce ? 'smooth' : 'auto' });
      setIndex(target);
    },
    [count],
  );

  // Jump to the starting slide before first paint.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollLeft = startIndex * track.clientWidth;
  }, [startIndex]);

  // Lock page scroll, focus the dialog, restore focus on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  // Keyboard: Esc closes, arrows navigate, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && count > 1) goTo(indexRef.current + 1);
      else if (e.key === 'ArrowLeft' && count > 1) goTo(indexRef.current - 1);
      else if (e.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll('button:not([disabled])');
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count, goTo, onClose]);

  // Keep the counter in sync when the user swipes.
  const frame = useRef(0);
  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track || !track.clientWidth) return;
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== indexRef.current) setIndex(Math.max(0, Math.min(count - 1, i)));
    });
  };

  // Keep the current slide aligned if the window is resized.
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      if (track) track.scrollLeft = indexRef.current * track.clientWidth;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const current = images[index];

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      className="fixed inset-0 z-[80] flex flex-col bg-bg/95 backdrop-blur-xl motion-safe:animate-[toast_0.25s_ease-out_both]"
    >
      <div className="flex h-16 shrink-0 items-center gap-4 border-b border-line px-4 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold sm:text-base">{title}</p>
          {count > 1 && (
            <p className="font-mono text-xs text-cool">
              Image {index + 1} of {count}
            </p>
          )}
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="ml-auto grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-cool/60 hover:text-cool"
        >
          <X className="size-[18px]" aria-hidden />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain"
        >
          {images.map((img, i) => (
            <div
              key={img.name}
              className="flex h-full w-full min-w-0 shrink-0 snap-center items-center justify-center p-3 sm:p-8"
              aria-hidden={i !== index}
            >
              <SafeImage
                name={img.name}
                ext={img.ext}
                alt={img.caption || title}
                label={img.caption}
                fit="contain"
                loading="eager"
                className="h-full w-full rounded-xl"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous image"
              className="glass absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink shadow-lg transition hover:scale-105 sm:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next image"
              className="glass absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink shadow-lg transition hover:scale-105 sm:right-6"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      <div className="shrink-0 border-t border-line px-4 py-3 sm:px-6">
        <p className="text-center text-sm text-muted">{current?.caption}</p>
        {count > 1 && (
          <div className="mt-3 flex justify-center gap-2">
            {images.map((img, i) => (
              <button
                key={img.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show image ${i + 1}: ${img.caption || ''}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition sm:h-14 sm:w-20 ${
                  i === index ? 'border-cool ring-2 ring-cool/30' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <SafeImage name={img.name} ext={img.ext} alt="" fit="cover" className="h-full w-full" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
