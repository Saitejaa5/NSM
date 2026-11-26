import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuCategories, type MenuCategory } from '../data/menu';
import { Eyebrow, Reveal } from './Reveal';
import { MediaPlaceholder } from './MediaPlaceholder';

interface MenuItemCardProps {
  item: NonNullable<MenuCategory['items'][number]>;
}

function MenuItemCard({ item }: MenuItemCardProps) {
  const imageUrl = item.image;
  const priceDisplay =
    item.price === null || item.price === ''
      ? 'Price on request'
      : `₹${item.price}`;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-[1.6rem] bg-white border border-ink-950/8 shadow-[0_16px_40px_-18px_rgba(20,17,14,0.3)] transition"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/20 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink-900">
            <span
              aria-hidden
              className={`h-2.5 w-2.5 rounded-sm border ${
                item.veg ? 'border-leaf-600' : 'border-chili-600'
              } grid place-items-center`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.veg ? 'bg-leaf-600' : 'bg-chili-600'
                }`}
              />
            </span>
            {item.veg ? 'Veg' : 'Non-Veg'}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          {item.veg ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-600/10 px-3 py-1 text-[11px] font-bold text-leaf-600 uppercase">
              Vegetarian
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-chili-600/10 px-3 py-1 text-[11px] font-bold text-chili-600 uppercase">
              Non-Veg
            </span>
          )}
        </div>
        {/* Placeholder shown when image fails to load */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ display: imageUrl ? 'none' : 'flex' }}
        >
          <MediaPlaceholder width={300} height={225} />
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-ink-950 group-hover:text-chili-600 transition">
            {item.name}
          </h3>
          <span className="font-display text-lg font-bold text-ink-800">
            {priceDisplay}
          </span>
        </div>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            {item.description}
          </p>
        )}
        <p className="mt-3 text-xs font-semibold text-ink-500 uppercase tracking-[0.15em]">
          {item.preparation}
        </p>
      </div>
    </motion.article>
  );
}

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState<'VEG' | 'PANEER' | 'CHICKEN'>(
    'VEG'
  );

  const activeCat = menuCategories.find((c) => c.id === activeCategory);

  return (
    <section id="menu" className="relative bg-cream-100 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <Eyebrow>Menu</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-ink-950 sm:text-4xl md:text-5xl">
                Menu
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 max-w-xl text-ink-600">
                Freshly prepared momos across three categories — VEG, PANEER and
                CHICKEN — each available steamed, fried or kurkuri. Prices and
                descriptions are set by the owner; update them in
                <code className="font-mono text-xs">src/data/menu.ts</code>.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Category tabs */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? 'bg-ink-950 text-cream-50 shadow-lg shadow-ink-950/25'
                    : 'bg-cream-50 text-ink-600 border border-ink-950/10 hover:bg-ink-950/5 hover:text-ink-950'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Menu items grid */}
        <Reveal delay={0.15}>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeCat?.items.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </Reveal>

        {/* Empty state notice */}
        <Reveal delay={0.2}>
          {activeCat?.items.some((i) => i.price === null) && (
            <p className="mt-6 text-center text-sm text-ink-500">
              Some prices are not yet set. Update <code className="font-mono text-xs">src/data/menu.ts</code>
              and refresh.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
