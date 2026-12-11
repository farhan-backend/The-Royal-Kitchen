import React from 'react';
import {
  RestaurantConfig,
  buildGoogleMapsUrl,
  buildTelUrl,
  formatCoordinatesDisplay,
} from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  config: RestaurantConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config }) => {
  const locationLabel = config.verifiedAddress.trim()
    ? config.verifiedAddress
    : formatCoordinatesDisplay(config.latitude, config.longitude);
  const mapsUrl = buildGoogleMapsUrl(config.latitude, config.longitude);
  const telUrl = buildTelUrl(config.phoneDial);

  return (
    <section
      id="top"
      aria-label="Hero banner"
      className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center justify-center pt-20 pb-14 sm:py-28 overflow-hidden bg-[#0F0E0C]"
    >
      {/* Background Photograph */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src="/src/assets/images/hero_royal_feast_1796918701210.jpg"
          alt="Candlelit table at The Royal Kitchen set with saffron dum biryani, artisanal flatbreads, and dark ceramic tableware"
          fallbackTitle="The Royal Kitchen Dining Experience"
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured contrast scrim for 4.5:1+ text readability across all viewports */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0D0C0A]/80 via-[#0D0C0A]/70 to-[#0D0C0A]/92"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(13,12,10,0.65)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Clean Unboxed Kicker: Restaurant Name & Tagline */}
        <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D8B36C] font-medium mb-4 sm:mb-5">
          <span>{config.brandName}</span>
          <span className="mx-2.5 text-[#C89D54]/60" aria-hidden="true">
            ·
          </span>
          <span className="normal-case tracking-normal italic font-display text-sm sm:text-base text-[#EAE2D0]">
            {config.tagline}
          </span>
        </p>

        {/* Main Headline */}
        <h1 className="font-display text-[clamp(2.25rem,5.2vw,4.25rem)] font-semibold text-[#FAF7F2] leading-[1.12] tracking-tight max-w-3xl mx-auto mb-5 sm:mb-6">
          {config.heroHeadline}
        </h1>

        {/* Supporting Text */}
        <p className="font-body text-base sm:text-lg md:text-xl text-[#E2DAC8] leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 font-normal">
          {config.heroSubheadline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
          <a
            href="#menu"
            className="min-h-[48px] px-7 py-3.5 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] font-semibold text-sm sm:text-base transition-colors flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
          >
            Explore Menu
          </a>
          <a
            href="#about"
            className="min-h-[48px] px-7 py-3.5 rounded-md bg-white/10 hover:bg-white/15 text-[#FAF7F2] border border-[#FAF7F2]/25 hover:border-[#C89D54]/60 font-medium text-sm sm:text-base transition-colors flex items-center justify-center whitespace-nowrap shrink-0 backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
          >
            Our Story
          </a>
        </div>

        {/* Quiet Unboxed Dining Info Strip */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#CFC6B4] tabular-nums">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E5C17B] transition-colors"
          >
            {locationLabel}
          </a>
          <span aria-hidden="true" className="text-[#C89D54]">
            ·
          </span>
          <span>Hours: {config.openingHours}</span>
          <span aria-hidden="true" className="text-[#C89D54]">
            ·
          </span>
          <a
            href={telUrl}
            className="hover:text-[#E5C17B] transition-colors"
          >
            {config.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
};
