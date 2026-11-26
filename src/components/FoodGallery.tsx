import React, { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  photos,
  videos,
  allCategories,
  videoCategories,
  type MediaFile,
} from '../generated/media-manifest';
import { Eyebrow, Reveal } from './Reveal';
import { MediaPlaceholder } from './MediaPlaceholder';
import { MediaLightbox } from './MediaLightbox';

interface GalleryCardProps {
  item: MediaFile;
  onSelect: (item: MediaFile) => void;
}

function GalleryCard({ item, onSelect }: GalleryCardProps) {
  const isVideo = item.type === 'video';
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="relative overflow-hidden rounded-[1rem] border border-ink-950/8 bg-ink-900 shadow-lg cursor-pointer group"
      onClick={() => onSelect(item)}
    >
      {isVideo ? (
        <video
          src={item.src}
          className="w-full h-[220px] object-cover"
          preload="none"
          poster=""
        />
      ) : (
        <img
          src={item.src}
          alt={item.filename}
          loading="lazy"
          decoding="async"
          className="w-full h-[220px] object-cover transition-transform duration-700 group-hover:scale-105"
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            setImageLoaded(true);
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-3 right-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-sm font-extrabold text-cream-50 truncate">
            {item.filename.replace(/\.[^/.]+$/, '')}
          </h4>
          <span className="text-[10px] font-bold text-gold-400 uppercase tracking-wider">
            {item.type === 'photo' ? 'PHOTO' : 'VIDEO'}
          </span>
        </div>
        <p className="mt-1 text-[10px] text-cream-50/60 truncate">
          {item.category}
        </p>
      </div>
      {/* Placeholder overlay if image not yet loaded */}
      {!isVideo && !imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <MediaPlaceholder width={220} height={220} className="opacity-50" />
        </div>
      )}
      <button
        aria-hidden
        className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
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
          className="text-cream-50 drop-shadow"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16" />
        </svg>
      </button>
    </motion.div>
  );
}

export default function FoodGallery() {
  const [viewMode, setViewMode] = useState<'photos' | 'videos'>('photos');
  const [photoFilter, setPhotoFilter] = useState<string>('All');
  const [videoFilter, setVideoFilter] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<MediaFile[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const items = viewMode === 'photos' ? photos : videos;
  const categories =
    viewMode === 'photos' ? allCategories : videoCategories;
  const currentFilter = viewMode === 'photos' ? photoFilter : videoFilter;
  const filteredItems = useMemo(() => {
    if (currentFilter === 'All') return items;
    return items.filter((i) => i.category === currentFilter);
  }, [items, currentFilter]);

  const groupedByCategory = useMemo(() => {
    const grouped: Record<string, MediaFile[]> = {};
    for (const item of filteredItems) {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    }
    return grouped;
  }, [filteredItems]);

  const openLightbox = useCallback(
    (_item: MediaFile, index: number, allItems: MediaFile[]) => {
      setLightboxItems(allItems);
      setLightboxIndex(index);
      setLightboxOpen(true);
    },
    []
  );

  // Photo card click handler — pass all items in current view for navigation
  const handlePhotoSelect = useCallback(
    (item: MediaFile) => {
      const allVisible = filteredItems;
      const idx = allVisible.findIndex((i) => i.id === item.id);
      openLightbox(item, idx >= 0 ? idx : 0, allVisible);
    },
    [filteredItems, openLightbox]
  );

  // Video card click handler — just open lightbox with single item
  const handleVideoSelect = useCallback(
    (item: MediaFile) => {
      openLightbox(item, 0, [item]);
    },
    [openLightbox]
  );

  return (
    <section id="gallery" className="relative bg-cream-50 py-16 md:py-24 overflow-hidden">
      {/* Decorative blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-ink-950/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <Reveal>
            <Eyebrow>Our Food Gallery</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-ink-950 sm:text-5xl md:text-6xl">
              Our Food Gallery
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl mx-auto text-ink-600">
              Photographs and videos from our kitchen. Add new files to{' '}
              <code className="font-mono text-xs bg-ink-950/10 px-2 py-1 rounded">
                public/media/
              </code>
              and they appear here automatically.
            </p>
          </Reveal>
        </div>

        {/* View mode tabs: Photos / Videos */}
        <Reveal delay={0.1}>
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center rounded-xl border border-ink-950/10 bg-ink-950/5 p-1">
              <button
                onClick={() => setViewMode('photos')}
                className={`px-6 py-2.5 rounded-lg text-sm font-extrabold transition-all ${
                  viewMode === 'photos'
                    ? 'bg-white shadow-sm text-ink-950'
                    : 'text-ink-600 hover:bg-ink-950/5'
                }`}
              >
                Photos
              </button>
              <button
                onClick={() => setViewMode('videos')}
                className={`px-6 py-2.5 rounded-lg text-sm font-extrabold transition-all ${
                  viewMode === 'videos'
                    ? 'bg-white shadow-sm text-ink-950'
                    : 'text-ink-600 hover:bg-ink-950/5'
                }`}
              >
                Videos
              </button>
            </div>
          </div>
        </Reveal>

        {/* Category filters */}
        <Reveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (viewMode === 'photos') setPhotoFilter(cat);
                  else setVideoFilter(cat);
                }}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
                  (viewMode === 'photos' ? photoFilter : videoFilter) === cat
                    ? 'bg-chili-600 text-cream-50 shadow-md'
                    : 'bg-cream-100 text-ink-600 border border-ink-950/10 hover:bg-ink-950/5 hover:text-ink-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Gallery grid */}
        <Reveal delay={0.2}>
          <div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredItems.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <MediaPlaceholder width={200} height={200} />
                <p className="mt-4 text-sm font-semibold text-ink-500">
                  No {viewMode} found
                </p>
                <p className="mt-1 text-xs text-ink-500/60">
                  Add files to public/media/{viewMode}/
                </p>
              </div>
            ) : (
              Object.entries(groupedByCategory).map(([cat, catItems]) => (
                <React.Fragment key={cat}>
                  <div className="col-span-full mb-2">
                    <p className="text-xs font-extrabold text-ink-500 uppercase tracking-wider pb-1">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catItems.map((item) => (
                      <GalleryCard
                        key={item.id}
                        item={item}
                        onSelect={
                          viewMode === 'photos'
                            ? handlePhotoSelect
                            : handleVideoSelect
                        }
                      />
                    ))}
                  </div>
                </React.Fragment>
              ))
            )}
          </div>
        </Reveal>

        {/* Footer note about regeneration */}
        <Reveal delay={0.25}>
          <p className="mt-10 text-center text-xs text-ink-500/60">
            Gallery is auto-generated from{' '}
            <code className="font-mono">public/media/</code>
            . Run{' '}
            <code className="font-mono">npm run generate:media</code>
            after adding new files, or use the dev watcher.
          </p>
        </Reveal>
      </div>

      <MediaLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={lightboxItems}
        initialIndex={lightboxIndex}
      />
    </section>
  );
}
