import React, { useEffect } from 'react';
import { X, MessageCircle, RotateCcw, Trash2 } from 'lucide-react';
import {
  MenuItem,
  RestaurantConfig,
  buildWhatsAppUrl,
} from '../config/restaurantData';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: RestaurantConfig;
  menuItems: MenuItem[];
  selectedQuantities: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearEnquiry: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  config,
  menuItems,
  selectedQuantities,
  onUpdateQuantity,
  onClearEnquiry,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedItems = menuItems.filter(
    (item) => (selectedQuantities[item.id] || 0) > 0
  );

  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.priceInr * (selectedQuantities[item.id] || 0),
    0
  );

  const enquiryMessage =
    selectedItems.length > 0
      ? [
          `Hello ${config.brandName},`,
          `I would like to enquire about the following menu items:`,
          ...selectedItems.map(
            (item) =>
              `• ${item.name} × ${selectedQuantities[item.id]} — ₹${
                item.priceInr * (selectedQuantities[item.id] || 0)
              }`
          ),
          `Estimated Total: ₹${totalAmount}`,
          `Please let me know table availability or takeaway readiness.`,
        ].join('\n')
      : config.whatsappDefaultMessage;

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    enquiryMessage
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 bg-[#0D0C0A]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-[#1A1814] border border-white/15 text-[#FAF7F2] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h3 id="enquiry-modal-title" className="font-display text-xl font-semibold">
            Your Menu & Table Enquiry
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry drawer"
            className="w-9 h-9 rounded-md text-[#C7BFAE] hover:text-[#FAF7F2] hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-4">
          {selectedItems.length === 0 ? (
            <p className="text-sm text-[#B5AC9B] py-6 text-center">
              No menu items selected yet. You can still send a direct table reservation enquiry on WhatsApp below.
            </p>
          ) : (
            <ul className="divide-y divide-white/10">
              {selectedItems.map((item) => {
                const qty = selectedQuantities[item.id] || 0;
                return (
                  <li
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#FAF7F2] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#A39A88] tabular-nums">
                        ₹{item.priceInr} each
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="inline-flex items-center gap-1 bg-[#12110E] border border-white/15 rounded-md p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-sm hover:bg-white/10 rounded cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-sm hover:bg-white/10 rounded cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#E5C17B] tabular-nums w-14 text-right">
                        ₹{item.priceInr * qty}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {selectedItems.length > 0 && (
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={onClearEnquiry}
                className="text-xs text-[#A39A88] hover:text-[#FAF7F2] inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Selection</span>
              </button>
              <div className="text-sm tabular-nums">
                <span className="text-[#B5AC9B]">Estimated Total: </span>
                <strong className="text-lg font-display text-[#E5C17B]">
                  ₹{totalAmount}
                </strong>
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-4 bg-[#12110E] border-t border-white/10 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-md text-xs font-medium text-[#D8D0C0] hover:bg-white/10 transition-colors cursor-pointer"
          >
            Continue Browsing
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Open Enquiry in WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: RestaurantConfig;
  menuItems: MenuItem[];
  onUpdateConfig: (updated: Partial<RestaurantConfig>) => void;
  onUpdateItemPrice: (itemId: string, newPriceInr: number) => void;
  onResetDefaults: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  menuItems,
  onUpdateConfig,
  onUpdateItemPrice,
  onResetDefaults,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-modal-title"
      className="fixed inset-0 z-50 bg-[#0D0C0A]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-[#1A1814] border border-white/15 text-[#FAF7F2] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h3
              id="customizer-modal-title"
              className="font-display text-xl font-semibold"
            >
              Restaurant Contact & Menu Configuration
            </h3>
            <p className="text-xs text-[#A39A88] mt-0.5">
              Update official contact details, GPS coordinates, and menu prices (₹) live.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close configuration modal"
            className="w-9 h-9 rounded-md text-[#C7BFAE] hover:text-[#FAF7F2] hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Restaurant Contact & Location Settings */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C89D54]">
              Official Contact & Location Settings
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="config-brand-name"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Restaurant Name
                </label>
                <input
                  id="config-brand-name"
                  type="text"
                  value={config.brandName}
                  onChange={(e) =>
                    onUpdateConfig({ brandName: e.target.value })
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2]"
                />
              </div>

              <div>
                <label
                  htmlFor="config-opening-hours"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Opening Hours
                </label>
                <input
                  id="config-opening-hours"
                  type="text"
                  value={config.openingHours}
                  onChange={(e) =>
                    onUpdateConfig({ openingHours: e.target.value })
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2]"
                />
              </div>

              <div>
                <label
                  htmlFor="config-phone-display"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Phone Number Display
                </label>
                <input
                  id="config-phone-display"
                  type="text"
                  value={config.phoneDisplay}
                  onChange={(e) => {
                    const val = e.target.value;
                    const digits = val.replace(/[^0-9]/g, '');
                    onUpdateConfig({
                      phoneDisplay: val,
                      phoneDial: digits ? `+${digits}` : val,
                      whatsappNumberInternational:
                        digits || config.whatsappNumberInternational,
                    });
                  }}
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="config-whatsapp-number"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  WhatsApp International Number (Digits)
                </label>
                <input
                  id="config-whatsapp-number"
                  type="text"
                  value={config.whatsappNumberInternational}
                  onChange={(e) =>
                    onUpdateConfig({
                      whatsappNumberInternational: e.target.value.replace(
                        /[^0-9]/g,
                        ''
                      ),
                    })
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="config-latitude"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Latitude
                </label>
                <input
                  id="config-latitude"
                  type="number"
                  min={-90}
                  max={90}
                  step="0.000001"
                  value={config.latitude}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    if (
                      !Number.isNaN(parsed) &&
                      parsed >= -90 &&
                      parsed <= 90
                    ) {
                      onUpdateConfig({ latitude: parsed });
                    }
                  }}
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="config-longitude"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Longitude
                </label>
                <input
                  id="config-longitude"
                  type="number"
                  min={-180}
                  max={180}
                  step="0.000001"
                  value={config.longitude}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    if (
                      !Number.isNaN(parsed) &&
                      parsed >= -180 &&
                      parsed <= 180
                    ) {
                      onUpdateConfig({ longitude: parsed });
                    }
                  }}
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] tabular-nums"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="config-verified-address"
                  className="block text-xs text-[#B5AC9B] mb-1"
                >
                  Verified Street Address (Optional — leave blank to display GPS coordinates)
                </label>
                <input
                  id="config-verified-address"
                  type="text"
                  value={config.verifiedAddress}
                  onChange={(e) =>
                    onUpdateConfig({ verifiedAddress: e.target.value })
                  }
                  placeholder="Optional verified address..."
                  className="w-full min-h-[40px] px-3 py-2 rounded-md bg-[#12110E] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#6E675C]"
                />
              </div>
            </div>
          </div>

          {/* Menu Item Prices (INR) */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C89D54]">
              Menu Prices (₹ INR)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-md bg-[#12110E] border border-white/10"
                >
                  <span className="text-xs sm:text-sm text-[#FAF7F2] truncate">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-xs text-[#C89D54]">₹</span>
                    <input
                      type="number"
                      min={1}
                      value={item.priceInr}
                      onChange={(e) =>
                        onUpdateItemPrice(
                          item.id,
                          Math.max(1, Number(e.target.value) || 0)
                        )
                      }
                      aria-label={`Price in INR for ${item.name}`}
                      className="w-20 px-2 py-1 rounded bg-[#1A1814] border border-white/15 text-sm text-right text-[#E5C17B] tabular-nums"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 py-4 bg-[#12110E] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDefaults}
            className="min-h-[40px] px-3.5 py-2 rounded-md text-xs font-medium text-[#B5AC9B] hover:text-[#FAF7F2] hover:bg-white/10 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Done & Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};
