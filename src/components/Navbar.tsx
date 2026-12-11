import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import {
  RestaurantConfig,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../config/restaurantData';

interface NavbarProps {
  config: RestaurantConfig;
  enquiryCount: number;
  onOpenEnquiryModal: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({
  config,
  enquiryCount,
  onOpenEnquiryModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumberInternational,
    config.whatsappDefaultMessage
  );
  const telHref = buildTelUrl(config.phoneDial);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#0F0E0C]/95 backdrop-blur-md border-b border-[#C89D54]/20'
          : 'bg-[#0F0E0C]/80 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#F7F3EB] hover:text-[#C89D54] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89D54]"
        >
          {config.brandName}
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#E5DEC9]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#C89D54] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C89D54] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89D54]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop + mobile hamburger trigger */}
        <div className="flex items-center gap-2 shrink-0">
          {enquiryCount > 0 ? (
            <button
              type="button"
              onClick={onOpenEnquiryModal}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-medium text-[#0F0E0C] bg-[#C89D54] hover:bg-[#D7B06A] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
            >
              Table Enquiry ({enquiryCount})
            </button>
          ) : (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0F0E0C] bg-[#C89D54] hover:bg-[#D7B06A] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54]"
            >
              Reserve via WhatsApp
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F7F3EB] hover:text-[#C89D54] hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#C89D54] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0F0E0C] border-b border-[#C89D54]/25 px-4 pt-2 pb-6 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-3.5 rounded-md text-base font-medium text-[#F7F3EB] hover:bg-white/5 hover:text-[#C89D54] transition-colors"
            >
              <span>{link.label}</span>
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2.5">
            {enquiryCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiryModal();
                }}
                className="w-full min-h-[44px] px-4 py-3 text-center text-sm font-semibold text-[#F7F3EB] bg-[#1F1C18] border border-[#C89D54]/50 rounded-md hover:bg-[#2A251F] transition-colors tabular-nums"
              >
                View Table Enquiry List ({enquiryCount})
              </button>
            )}
            <a
              href={telHref}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] px-4 py-3 flex items-center justify-center text-sm font-medium text-[#FAF7F2] bg-white/10 hover:bg-white/15 border border-white/15 rounded-md transition-colors tabular-nums"
            >
              Call {config.phoneDisplay}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] px-4 py-3 flex items-center justify-center text-sm font-semibold text-[#0F0E0C] bg-[#C89D54] hover:bg-[#D7B06A] rounded-md transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
