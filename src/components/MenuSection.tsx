import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
} from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  menuItems: MenuItem[];
  selectedQuantities: Record<string, number>;
  onToggleEnquiryItem: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenEnquiryModal: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  selectedQuantities,
  onToggleEnquiryItem,
  onUpdateQuantity,
  onOpenEnquiryModal,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>('All Favourites');

  const filteredItems =
    activeCategory === 'All Favourites'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const totalSelectedCount = Object.values(selectedQuantities).reduce<number>(
    (acc, qty) => acc + Number(qty),
    0
  );

  const totalSelectedAmount = menuItems.reduce((sum, item) => {
    const qty = selectedQuantities[item.id] || 0;
    return sum + item.priceInr * qty;
  }, 0);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#12110E] text-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-[0.15em] uppercase text-[#C89D54] mb-2.5">
              Curated Culinary Selection
            </p>
            <h2
              id="menu-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#FAF7F2] leading-tight"
            >
              Our Signature Menu
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#BEB6A6] max-w-md">
            Handcrafted starters, slow-simmered royal curries, aromatic handi biryani, and house-made indulgent finishes.
          </p>
        </div>

        {/* Category Filter Bar — Horizontally scrollable on mobile, clean segmented buttons */}
        <div
          role="tablist"
          aria-label="Food menu categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 sm:mb-10 border-b border-white/10"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All Favourites'
                ? menuItems.length
                : menuItems.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89D54] ${
                  isActive
                    ? 'bg-[#C89D54] text-[#0F0E0C] font-semibold'
                    : 'bg-[#1C1A16] text-[#D8D0C0] hover:bg-[#26231D] hover:text-[#FAF7F2]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-2 text-xs tabular-nums ${
                    isActive ? 'text-[#0F0E0C]/75' : 'text-[#968E7E]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid: Single column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => {
            const quantity = selectedQuantities[item.id] || 0;

            return (
              <article
                key={item.id}
                className="group rounded-xl bg-[#1A1814] border border-white/10 hover:border-[#C89D54]/45 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Dish Photograph (4:3 Aspect Ratio) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F0E0C]">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Dish Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#B5AC9B] mb-2">
                      <span className="uppercase tracking-wider text-[#C89D54] font-medium">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dietaryLabel}</span>
                    </div>

                    {/* Dish Name & Price in INR (₹) */}
                    <div className="flex items-baseline justify-between gap-3 mb-2.5">
                      <h3 className="font-display text-xl font-semibold text-[#FAF7F2] leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-display text-xl font-semibold text-[#E5C17B] tabular-nums shrink-0">
                        ₹{item.priceInr}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-[#C7BFAEE6] leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer: Serving Note & Interactive Enquiry Action */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#9E9585] truncate">
                      {item.servingNote}
                    </span>

                    {quantity === 0 ? (
                      <button
                        type="button"
                        onClick={() => onToggleEnquiryItem(item.id)}
                        className="min-h-[40px] px-3.5 py-2 rounded-md bg-white/8 hover:bg-[#C89D54] text-[#FAF7F2] hover:text-[#0F0E0C] text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89D54]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Enquiry</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 bg-[#26221B] border border-[#C89D54]/50 rounded-md p-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center rounded text-sm font-semibold text-[#FAF7F2] hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-semibold text-[#E5C17B] tabular-nums inline-flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-8 h-8 flex items-center justify-center rounded text-sm font-semibold text-[#FAF7F2] hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Summary Bar & Demonstration Note */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#968E7E]">
            All menu items and prices (₹) shown above are demonstration content and can be tailored to your restaurant’s menu.
          </p>

          {totalSelectedCount > 0 && (
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 bg-[#1E1B16] border border-[#C89D54]/40 rounded-lg px-4 py-3">
              <div className="text-xs sm:text-sm text-[#FAF7F2] tabular-nums">
                <span className="text-[#BEB6A6]">Selected Dishes:</span>{' '}
                <strong className="font-semibold">{totalSelectedCount}</strong>
                <span className="mx-2 text-[#C89D54]">·</span>
                <span className="text-[#BEB6A6]">Est. Total:</span>{' '}
                <strong className="font-semibold text-[#E5C17B]">
                  ₹{totalSelectedAmount}
                </strong>
              </div>
              <button
                type="button"
                onClick={onOpenEnquiryModal}
                className="min-h-[40px] px-4 py-2 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Send Order Enquiry via WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
