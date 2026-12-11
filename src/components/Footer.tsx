import React from 'react';
import {
  RestaurantConfig,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  formatCoordinatesDisplay,
} from '../config/restaurantData';

interface FooterProps {
  config: RestaurantConfig;
  onOpenCustomizer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenCustomizer }) => {
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    config.whatsappDefaultMessage
  );
  const telUrl = buildTelUrl(config.phoneDial);
  const mapsUrl = buildGoogleMapsUrl(config.latitude, config.longitude);
  const directionsUrl = buildGoogleMapsDirectionsUrl(
    config.latitude,
    config.longitude
  );
  const coordsLabel = formatCoordinatesDisplay(
    config.latitude,
    config.longitude
  );

  return (
    <footer className="bg-[#0B0A08] text-[#D8D0C0] border-t border-white/10 pt-14 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2] hover:text-[#C89D54] transition-colors inline-block"
            >
              {config.brandName}
            </a>
            <p className="font-display italic text-base text-[#C89D54] mt-1.5">
              {config.tagline}
            </p>
            <p className="text-sm text-[#9E9585] mt-4 max-w-sm leading-relaxed">
              Gather around the table for comforting favourites, freshly prepared dishes, and warm hospitality.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5AC9B]">
              <li>
                <a
                  href="#about"
                  className="hover:text-[#C89D54] transition-colors"
                >
                  Our Story & Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="hover:text-[#C89D54] transition-colors"
                >
                  Signature Menu & Prices
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-[#C89D54] transition-colors"
                >
                  Dining & Food Gallery
                </a>
              </li>
              <li>
                <a
                  href="#visit"
                  className="hover:text-[#C89D54] transition-colors"
                >
                  Location & Hours
                </a>
              </li>
            </ul>
          </div>

          {/* Visit & Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] mb-4">
              Visit & Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5AC9B] tabular-nums">
              <li>
                Location:{' '}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F2] hover:text-[#C89D54] underline underline-offset-2 transition-colors"
                >
                  {config.verifiedAddress.trim()
                    ? config.verifiedAddress
                    : coordsLabel}
                </a>
              </li>
              <li>Hours: {config.openingHours}</li>
              <li>
                Phone:{' '}
                <a
                  href={telUrl}
                  className="text-[#E5C17B] hover:underline font-medium"
                >
                  {config.phoneDisplay}
                </a>
              </li>
              <li className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C89D54] hover:underline font-medium"
                >
                  Chat on WhatsApp →
                </a>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8D0C0] hover:text-[#C89D54] hover:underline font-medium"
                >
                  Get Directions →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Subtle Developer Credit */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8A8273]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              © {new Date().getFullYear()} {config.brandName}.
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="text-[#B5AC9B] hover:text-[#C89D54] underline underline-offset-2 transition-colors cursor-pointer"
            >
              Configure Contact & Prices
            </button>
          </div>

          {/* Subtle Developer Credit */}
          <p className="text-xs text-[#8A8273]">{config.developerCreditText}</p>
        </div>
      </div>
    </footer>
  );
};
