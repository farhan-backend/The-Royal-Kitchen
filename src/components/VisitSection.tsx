import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import {
  MenuItem,
  RestaurantConfig,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  formatCoordinatesDisplay,
} from '../config/restaurantData';
import { RestaurantLocationMap } from './RestaurantLocationMap';

interface VisitSectionProps {
  config: RestaurantConfig;
  menuItems: MenuItem[];
  selectedQuantities: Record<string, number>;
  quotaExceeded: boolean;
  onOpenCustomizer: () => void;
}

export const VisitSection: React.FC<VisitSectionProps> = ({
  config,
  menuItems,
  selectedQuantities,
  quotaExceeded,
  onOpenCustomizer,
}) => {
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [diningSlot, setDiningSlot] = useState('Dinner (7:30 PM – 9:30 PM)');
  const [customNote, setCustomNote] = useState('');

  const selectedDishLines = menuItems
    .filter((item) => (selectedQuantities[item.id] || 0) > 0)
    .map(
      (item) =>
        `• ${item.name} × ${selectedQuantities[item.id]} (₹${
          item.priceInr * (selectedQuantities[item.id] || 0)
        })`
    );

  const composedWhatsAppMessage = [
    `Hello ${config.brandName},`,
    guestName.trim()
      ? `My name is ${guestName.trim()}. I would like to enquire about dining with you.`
      : config.whatsappDefaultMessage,
    `Party Size: ${partySize}`,
    `Preferred Time: ${diningSlot}`,
    selectedDishLines.length > 0
      ? `\nPre-selected Menu Items:\n${selectedDishLines.join('\n')}`
      : '',
    customNote.trim() ? `Note: ${customNote.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const directWhatsAppUrl = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    config.whatsappDefaultMessage
  );

  const customEnquiryWhatsAppUrl = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    composedWhatsAppMessage
  );

  const telUrl = buildTelUrl(config.phoneDial);
  const googleMapsUrl = buildGoogleMapsUrl(config.latitude, config.longitude);
  const directionsUrl = buildGoogleMapsDirectionsUrl(
    config.latitude,
    config.longitude
  );
  const coordinatesDisplay = formatCoordinatesDisplay(
    config.latitude,
    config.longitude
  );

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#12110E] text-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-medium tracking-[0.15em] uppercase text-[#C89D54] mb-2.5">
            Location & Reservations
          </p>
          <h2
            id="visit-heading"
            className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#FAF7F2] leading-tight mb-4"
          >
            Visit {config.brandName}
          </h2>
          <p className="text-sm sm:text-base text-[#C2B9A7] leading-relaxed">
            Whether you are planning a relaxed family dinner, a celebration with friends, or a quick takeaway enquiry, reach us directly by WhatsApp, phone, or turn-by-turn directions.
          </p>
        </div>

        {/* 2-Column Layout: Left Location & Contact Details | Right Interactive WhatsApp Enquiry Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Coordinates, Hours, Direct Contact & Navigation Actions */}
          <div className="lg:col-span-6 rounded-xl bg-[#1A1814] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#FAF7F2]">
                    {config.brandName}
                  </h3>
                  <p className="text-xs text-[#C89D54] mt-0.5">
                    {config.tagline}
                  </p>
                </div>
                <span className="text-xs text-[#A39A88] tabular-nums">
                  {config.openingHours}
                </span>
              </div>

              {/* Information List */}
              <dl className="space-y-6 text-sm sm:text-base">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#9E9585] font-medium mb-1">
                    {config.verifiedAddress.trim()
                      ? 'Verified Address & GPS Coordinates'
                      : 'Exact Location Coordinates'}
                  </dt>
                  <dd className="text-[#FAF7F2] font-medium leading-relaxed tabular-nums">
                    {config.verifiedAddress.trim() ? (
                      <>
                        <span>{config.verifiedAddress}</span>
                        <span className="block text-xs text-[#A39A88] mt-1">
                          GPS: {coordinatesDisplay} ({config.latitude},{' '}
                          {config.longitude})
                        </span>
                      </>
                    ) : (
                      <>
                        <span>{coordinatesDisplay}</span>
                        <span className="block text-xs text-[#A39A88] mt-1">
                          Latitude: {config.latitude} · Longitude:{' '}
                          {config.longitude}
                        </span>
                      </>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#9E9585] font-medium mb-1">
                    Opening Hours
                  </dt>
                  <dd className="text-[#FAF7F2] font-medium tabular-nums">
                    {config.openingHours}
                    <span className="mx-2 text-[#C89D54]">·</span>
                    <span className="text-sm text-[#C2B9A7] font-normal">
                      {config.openingDays}
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#9E9585] font-medium mb-1">
                    Phone & WhatsApp
                  </dt>
                  <dd className="tabular-nums">
                    <a
                      href={telUrl}
                      className="text-lg text-[#E5C17B] hover:underline font-semibold"
                    >
                      {config.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Four Direct Contact & Navigation Buttons: WhatsApp, Call, View on Google Maps, Get Directions */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 py-3 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={telUrl}
                  className="min-h-[48px] px-4 py-3 rounded-md bg-white/10 hover:bg-white/15 text-[#FAF7F2] border border-white/15 font-medium text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#C89D54]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 py-3 rounded-md bg-[#221F1A] hover:bg-[#2B2720] text-[#FAF7F2] border border-[#C89D54]/35 font-medium text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
                >
                  <MapPin className="w-4 h-4 shrink-0 text-[#C89D54]" />
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A39A88] shrink-0" />
                </a>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 py-3 rounded-md bg-[#221F1A] hover:bg-[#2B2720] text-[#FAF7F2] border border-[#C89D54]/35 font-medium text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
                >
                  <Navigation className="w-4 h-4 shrink-0 text-[#C89D54]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Configurable Settings Shortcut */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#968E7E]">
              <span>
                Contact number and GPS coordinates are centrally configurable.
              </span>
              <button
                type="button"
                onClick={onOpenCustomizer}
                className="text-[#C89D54] hover:underline font-medium cursor-pointer whitespace-nowrap shrink-0"
              >
                Edit Contact Config
              </button>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Reservation & Enquiry Composer */}
          <div className="lg:col-span-6 rounded-xl bg-[#1A1814] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] mb-2">
                Instant WhatsApp Table Enquiry
              </h3>
              <p className="text-sm text-[#BEB6A6] mb-6">
                Customize your enquiry below to open WhatsApp directly with{' '}
                <span className="text-[#E5C17B] font-medium tabular-nums">
                  {config.phoneDisplay}
                </span>{' '}
                and a pre-filled reservation message.
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-guest-name"
                    className="block text-xs uppercase tracking-wider text-[#B5AC9B] font-medium mb-1.5"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="enquiry-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Rahul Sharma"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#6E675C] focus:outline-none focus:border-[#C89D54]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-party-size"
                      className="block text-xs uppercase tracking-wider text-[#B5AC9B] font-medium mb-1.5"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="enquiry-party-size"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C89D54]"
                    >
                      <option value="2 Guests">2 Guests</option>
                      <option value="3–4 Guests">3–4 Guests</option>
                      <option value="5–6 Guests (Family Table)">
                        5–6 Guests (Family Table)
                      </option>
                      <option value="8+ Guests (Group Gathering)">
                        8+ Guests (Group Gathering)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-dining-slot"
                      className="block text-xs uppercase tracking-wider text-[#B5AC9B] font-medium mb-1.5"
                    >
                      Preferred Session
                    </label>
                    <select
                      id="enquiry-dining-slot"
                      value={diningSlot}
                      onChange={(e) => setDiningSlot(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C89D54]"
                    >
                      <option value="Lunch (12:30 PM – 3:00 PM)">
                        Lunch (12:30 PM – 3:00 PM)
                      </option>
                      <option value="Evening (5:00 PM – 7:00 PM)">
                        Evening (5:00 PM – 7:00 PM)
                      </option>
                      <option value="Dinner (7:30 PM – 9:30 PM)">
                        Dinner (7:30 PM – 9:30 PM)
                      </option>
                      <option value="Late Dinner (9:30 PM – 10:30 PM)">
                        Late Dinner (9:30 PM – 10:30 PM)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-custom-note"
                    className="block text-xs uppercase tracking-wider text-[#B5AC9B] font-medium mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <input
                    id="enquiry-custom-note"
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g., Quiet corner table, birthday celebration, less spicy"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#6E675C] focus:outline-none focus:border-[#C89D54]"
                  />
                </div>

                {/* Live Pre-filled WhatsApp Message Preview */}
                <div className="rounded-lg bg-[#12110E] border border-white/10 p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-[#9E9585] mb-1.5">
                    Pre-filled WhatsApp Message Preview
                  </p>
                  <pre className="font-body text-xs text-[#D8D0C0] whitespace-pre-wrap leading-relaxed">
                    {composedWhatsAppMessage}
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <a
                href={customEnquiryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3.5 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Send Pre-filled Enquiry on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Google Maps Location Section */}
        <div className="mt-10 sm:mt-12" aria-label="Embedded restaurant location map">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C89D54]">
                Find Us on the Map
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF7F2] mt-1">
                Exact Restaurant Location
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A39A88] tabular-nums">
              Coordinates: {config.latitude}, {config.longitude}
            </p>
          </div>

          <RestaurantLocationMap
            brandName={config.brandName}
            verifiedAddress={config.verifiedAddress}
            latitude={config.latitude}
            longitude={config.longitude}
            openingHours={config.openingHours}
            quotaExceeded={quotaExceeded}
          />
        </div>
      </div>
    </section>
  );
};
