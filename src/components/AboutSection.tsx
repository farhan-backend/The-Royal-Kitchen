import React from 'react';
import { ABOUT_PILLARS, RestaurantConfig } from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  config: RestaurantConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] text-[#161512] border-b border-[#161512]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#8C6628] mb-3">
              Our Culinary Philosophy
            </p>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#161512] leading-[1.18] tracking-tight mb-6"
            >
              {config.aboutHeading}
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] text-[#45413A] leading-relaxed">
              <p>{config.aboutIntroParagraph1}</p>
              <p>{config.aboutIntroParagraph2}</p>
            </div>

            {/* Five Core Focus Highlights — Rendered as clean unboxed typographic structure */}
            <div className="mt-8 pt-6 border-t border-[#161512]/10">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E675C] mb-3">
                What Defines Every Table at {config.brandName}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#1E1C18]">
                <span>Freshly Prepared Food</span>
                <span aria-hidden="true" className="text-[#C89D54]">
                  ·
                </span>
                <span>Quality Ingredients</span>
                <span aria-hidden="true" className="text-[#C89D54]">
                  ·
                </span>
                <span>Delicious Flavours</span>
                <span aria-hidden="true" className="text-[#C89D54]">
                  ·
                </span>
                <span>Comfortable Dining</span>
                <span aria-hidden="true" className="text-[#C89D54]">
                  ·
                </span>
                <span>Memorable Experiences</span>
              </div>
            </div>
          </div>

          {/* Photography Showcase Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch">
            <div className="relative rounded-xl overflow-hidden bg-[#161512] aspect-[4/3] sm:aspect-auto sm:h-full min-h-[240px]">
              <ResilientImage
                src="/src/assets/images/main_royal_dum_biryani_1796918706475.jpg"
                alt="Traditional clay handi Royal Dum Biryani freshly prepared with saffron and whole spices"
                fallbackTitle="Handi Dum Biryani"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0C0A]/85 via-[#0D0C0A]/40 to-transparent p-4">
                <p className="font-display text-sm sm:text-base text-[#FAF7F2]">
                  Traditional Clay Handi Cooking
                </p>
                <p className="text-xs text-[#D5CCB8] mt-0.5">
                  Slow-steamed to lock in saffron & spice aromatics
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="relative rounded-xl overflow-hidden bg-[#161512] aspect-[4/3] flex-1 min-h-[180px]">
                <ResilientImage
                  src="/src/assets/images/starter_paneer_tikka_1796918705245.jpg"
                  alt="Char-grilled Paneer Tikka skewers roasted in a traditional clay tandoor"
                  fallbackTitle="Clay Tandoor Craft"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="rounded-xl bg-[#161512] text-[#FAF7F2] p-5 sm:p-6 flex flex-col justify-between border border-[#C89D54]/25">
                <p className="font-display italic text-base sm:text-lg text-[#EAE1CE] leading-snug">
                  “Crafted with patience, served with warmth, and meant to be enjoyed together around the table.”
                </p>
                <p className="text-xs text-[#C89D54] mt-3 tracking-wide uppercase font-medium">
                  {config.brandName} · Culinary Promise
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Editorial Pillars Below the Split */}
        <div className="mt-14 sm:mt-16 pt-12 border-t border-[#161512]/10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {ABOUT_PILLARS.map((pillar) => (
            <div key={pillar.number} className="flex flex-col">
              <span className="font-display text-sm font-semibold text-[#9C732F] mb-2 tabular-nums">
                {pillar.number}
              </span>
              <h3 className="font-display text-xl font-semibold text-[#161512] mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4A453E] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
