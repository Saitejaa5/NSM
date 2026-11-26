import { useEffect, useState, useCallback } from 'react';
import type { MediaFile } from '../generated/media-manifest';

interface MediaLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: MediaFile[];
  initialIndex: number;
}

export function MediaLightbox({
  isOpen,
  onClose,
  items,
  initialIndex = 0,
}: MediaLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const currentItem = items[currentIndex];

  const goTo = useCallback(
    (index: number) => {
      const next = (index + items.length) % items.length;
      setCurrentIndex(next);
    },
    [items.length]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goTo(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        goTo(currentIndex + 1);
      }
    },
    [currentIndex, items.length, onClose, goTo]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown, onClose]);

  if (!isOpen || !currentItem) return null;

  const isVideo = currentItem.type === 'video';

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink-950/95 flex flex-col items-center justify-center p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Media lightbox"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-ink-950/80 text-cream-50 flex items-center justify-center transition hover:bg-ink-950"
        aria-label="Close lightbox"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="relative flex items-center justify-center w-full max-w-3xl sm:max-w-[700px]">
        <button
          onClick={() => goTo(currentIndex - 1)}
          disabled={items.length <= 1}
          className="absolute left-0 z-20 h-full w-16 flex items-center justify-center bg-ink-950/40 hover:bg-ink-950/60 text-cream-50 transition disabled:opacity-0"
          aria-label="Previous"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="relative max-w-full max-h-[85vh] flex flex-col items-center justify-center">
          {isVideo ? (
            <video
              src={currentItem.src}
              controls
              autoPlay
              className="w-full max-h-[85vh] object-contain rounded-xl bg-ink-900"
              poster=""
            />
          ) : (
            <img
              src={currentItem.src}
              alt={currentItem.filename}
              className="w-full max-h-[85vh] object-contain rounded-xl"
              loading="lazy"
            />
          )}
          <p className="mt-3 text-xs font-semibold text-cream-50/70 truncate max-w-[80%]">
            {currentItem.filename}
          </p>
        </div>

        <button
          onClick={() => goTo(currentIndex + 1)}
          disabled={items.length <= 1}
          className="absolute right-0 z-20 h-full w-16 flex items-center justify-center bg-ink-950/40 hover:bg-ink-950/60 text-cream-50 transition disabled:opacity-0"
          aria-label="Next"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-cream-50/60">
        <span>
          {currentIndex + 1} / {items.length}
        </span>
        <span className="text-ink-500">{currentItem.category}</span>
      </div>
    </div>
  );
}
