import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_RESTAURANT_CONFIG,
  MenuItem,
  RestaurantConfig,
  buildWhatsAppUrl,
} from './config/restaurantData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { CustomizerModal, EnquiryModal } from './components/DemoConfigModal';

export default function App() {
  const [config, setConfig] = useState<RestaurantConfig>(
    INITIAL_RESTAURANT_CONFIG
  );
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedQuantities, setSelectedQuantities] = useState<
    Record<string, number>
  >({});
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [customizerModalOpen, setCustomizerModalOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const handleToggleEnquiryItem = (itemId: string) => {
    setSelectedQuantities((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setSelectedQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta);
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = nextQty;
      }
      return updated;
    });
  };

  const handleClearEnquiry = () => {
    setSelectedQuantities({});
  };

  const handleUpdateConfig = (partial: Partial<RestaurantConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const handleUpdateItemPrice = (itemId: string, newPriceInr: number) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, priceInr: newPriceInr } : item
      )
    );
  };

  const handleResetDefaults = () => {
    setConfig(INITIAL_RESTAURANT_CONFIG);
    setMenuItems(INITIAL_MENU_ITEMS);
  };

  const enquiryCount = Object.values(selectedQuantities).reduce<number>(
    (acc, qty) => acc + Number(qty),
    0
  );

  const mobileWhatsAppUrl = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    config.whatsappDefaultMessage
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#161512] overflow-x-hidden">
      {/* Non-intrusive Google Maps Platform Quota Notice (shown only on quota/auth exhaustion) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <Navbar
        config={config}
        enquiryCount={enquiryCount}
        onOpenEnquiryModal={() => setEnquiryModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection config={config} />
        <AboutSection config={config} />
        <MenuSection
          menuItems={menuItems}
          selectedQuantities={selectedQuantities}
          onToggleEnquiryItem={handleToggleEnquiryItem}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenEnquiryModal={() => setEnquiryModalOpen(true)}
        />
        <GallerySection />
        <VisitSection
          config={config}
          menuItems={menuItems}
          selectedQuantities={selectedQuantities}
          quotaExceeded={mapsQuotaExceeded}
          onOpenCustomizer={() => setCustomizerModalOpen(true)}
        />
      </main>

      {/* Footer with Subtle Developer Credit */}
      <Footer
        config={config}
        onOpenCustomizer={() => setCustomizerModalOpen(true)}
      />

      {/* Floating WhatsApp Button — Bottom-left across mobile, tablet & desktop with safe-area insets */}
      <div className="fixed z-30 bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-[calc(1.25rem+env(safe-area-inset-left,0px))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:left-[calc(1.5rem+env(safe-area-inset-left,0px))]">
        {enquiryCount > 0 ? (
          <button
            type="button"
            onClick={() => setEnquiryModalOpen(true)}
            aria-label={`Open WhatsApp menu enquiry (${enquiryCount} items selected)`}
            className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#161512] text-[#FAF7F2] border border-[#C89D54] font-semibold text-xs shadow-lg flex items-center gap-2 tabular-nums cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#C89D54]" />
            <span>WhatsApp Enquiry ({enquiryCount})</span>
          </button>
        ) : (
          <a
            href={mobileWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${config.brandName} on WhatsApp (${config.phoneDisplay})`}
            className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#161512] text-[#FAF7F2] border border-[#C89D54] font-semibold text-xs shadow-lg flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#C89D54]" />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      {/* Modals */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        config={config}
        menuItems={menuItems}
        selectedQuantities={selectedQuantities}
        onUpdateQuantity={handleUpdateQuantity}
        onClearEnquiry={handleClearEnquiry}
      />

      <CustomizerModal
        isOpen={customizerModalOpen}
        onClose={() => setCustomizerModalOpen(false)}
        config={config}
        menuItems={menuItems}
        onUpdateConfig={handleUpdateConfig}
        onUpdateItemPrice={handleUpdateItemPrice}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
