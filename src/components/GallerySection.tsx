import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] text-[#161512] border-b border-[#161512]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-[0.15em] uppercase text-[#8C6628] mb-2.5">
              Atmosphere & Presentation
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#161512] leading-tight"
            >
              A Glimpse Inside The Royal Kitchen
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A453E] max-w-md">
            From candlelit evening tables to slow-cooked handi specials and tandoor-charred favourites, explore our dining atmosphere.
          </p>
        </div>

        {/* Carefully Arranged Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View larger photograph: ${item.title}`}
              className="group relative rounded-xl overflow-hidden bg-[#161512] aspect-[4/3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54] cursor-pointer"
            >
              <ResilientImage
                src={item.imageUrl}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              {/* Subtle Gradient Overlay for Caption Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/90 via-[#0D0C0A]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Top Right Expand Affordance Icon */}
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0F0E0C]/70 text-[#FAF7F2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Caption Footer */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-xs uppercase tracking-wider text-[#D8B36C] font-medium mb-1">
                  {item.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#FAF7F2] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#D5CCB8] mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0D0C0A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161512] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#C89D54] tabular-nums">
                <span>
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-wider">
                  {activeItem.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery preview"
                className="w-10 h-10 rounded-md text-[#FAF7F2] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative aspect-[16/10] bg-[#0D0C0A] flex items-center justify-center">
              <ResilientImage
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="w-full h-full object-cover"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0F0E0C]/80 hover:bg-[#C89D54] text-[#FAF7F2] hover:text-[#0F0E0C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0F0E0C]/80 hover:bg-[#C89D54] text-[#FAF7F2] hover:text-[#0F0E0C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="p-4 sm:p-6 bg-[#161512] text-[#FAF7F2]">
              <h3 className="font-display text-xl font-semibold">
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#C7BFAE] mt-1">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
