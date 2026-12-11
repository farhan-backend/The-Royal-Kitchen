/**
 * ============================================================================
 * THE ROYAL KITCHEN — CENTRALIZED CONTACT & LOCATION CONFIGURATION
 * ============================================================================
 * Update the values inside RESTAURANT_CONTACT_CONFIG below to rebrand or adapt
 * this website for any restaurant client. Every WhatsApp link, click-to-call
 * link, embedded Google Map, Directions button, and footer reference reads
 * directly from this single source of truth.
 */
export const RESTAURANT_CONTACT_CONFIG = {
  /** Human-readable phone number displayed across the website and footer */
  phoneDisplay: '+91 8888625453',
  /** E.164 telephone number used in tel: links (no spaces) */
  phoneE164: '+918888625453',
  /** International digits-only WhatsApp number used in https://wa.me/<number> */
  whatsappNumberInternational: '918888625453',
  /** Default pre-filled WhatsApp enquiry message */
  whatsappDefaultMessage:
    'Hello The Royal Kitchen, I would like to enquire about table availability, location, and your menu.',
  /** Exact restaurant GPS latitude */
  latitude: 19.894078,
  /** Exact restaurant GPS longitude */
  longitude: 75.348577,
  /**
   * Optional verified street address. Leave blank to display exact GPS
   * coordinates without inventing a street address.
   */
  verifiedAddress: '',
} as const;

export type MenuCategory =
  | 'All Favourites'
  | 'Starters'
  | 'Main Course'
  | 'Desserts'
  | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Favourites'>;
  priceInr: number;
  description: string;
  servingNote: string;
  dietaryLabel: string;
  imageUrl: string;
  imageAlt: string;
  isSignature?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Dining Atmosphere' | 'Signature Dishes' | 'Culinary Craft';
  caption: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
}

export interface RestaurantConfig {
  brandName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutHeading: string;
  aboutIntroParagraph1: string;
  aboutIntroParagraph2: string;
  verifiedAddress: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  openingDays: string;
  phoneDisplay: string;
  phoneDial: string;
  whatsappNumberInternational: string;
  whatsappDefaultMessage: string;
  developerStudioName: string;
  developerCreditText: string;
}

/**
 * Formats coordinates into a clean, readable GPS string (e.g., "19.894078° N, 75.348577° E").
 */
export function formatCoordinatesDisplay(lat: number, lng: number): string {
  const safeLat = Number.isFinite(lat) ? lat : RESTAURANT_CONTACT_CONFIG.latitude;
  const safeLng = Number.isFinite(lng) ? lng : RESTAURANT_CONTACT_CONFIG.longitude;
  const latDir = safeLat >= 0 ? 'N' : 'S';
  const lngDir = safeLng >= 0 ? 'E' : 'W';
  return `${Math.abs(safeLat).toFixed(6)}° ${latDir}, ${Math.abs(safeLng).toFixed(6)}° ${lngDir}`;
}

/**
 * Formats an international phone number and message into a valid WhatsApp click-to-chat URL.
 * Produces https://wa.me/918888625453?text=...
 */
export function buildWhatsAppUrl(
  phoneInternational: string,
  message?: string
): string {
  const sanitizedPhone =
    phoneInternational.replace(/[^0-9]/g, '') ||
    RESTAURANT_CONTACT_CONFIG.whatsappNumberInternational;
  const baseUrl = `https://wa.me/${sanitizedPhone}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Formats an E.164 phone number into a valid tel: link.
 * Produces tel:+918888625453
 */
export function buildTelUrl(phoneDial: string): string {
  const cleaned =
    phoneDial.replace(/[^0-9+]/g, '') || RESTAURANT_CONTACT_CONFIG.phoneE164;
  return `tel:${cleaned}`;
}

/**
 * Builds the exact Google Maps coordinate pin URL.
 * Produces https://www.google.com/maps?q=19.894078,75.348577
 */
export function buildGoogleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

/**
 * Builds the exact Google Maps turn-by-turn directions URL to the restaurant coordinates.
 * Produces https://www.google.com/maps/dir/?api=1&destination=19.894078,75.348577
 */
export function buildGoogleMapsDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/**
 * Custom editorial botanical cooler artwork encoded as a self-contained SVG data URI
 * so every menu item renders instantaneously with zero external URL dependencies.
 */
const SEASONAL_COOLER_ARTWORK = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#2A241B" />
      <stop offset="55%" stop-color="#15130F" />
      <stop offset="100%" stop-color="#0B0A08" />
    </radialGradient>
    <linearGradient id="drinkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E6A947" stop-opacity="0.9" />
      <stop offset="45%" stop-color="#C87D28" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#6B3710" stop-opacity="0.95" />
    </linearGradient>
    <linearGradient id="glassHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28" />
      <stop offset="20%" stop-color="#FFFFFF" stop-opacity="0.04" />
      <stop offset="85%" stop-color="#FFFFFF" stop-opacity="0.02" />
      <stop offset="100%" stop-color="#EAC684" stop-opacity="0.24" />
    </linearGradient>
    <linearGradient id="tableGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1B1814" />
      <stop offset="100%" stop-color="#0D0C0A" />
    </linearGradient>
  </defs>

  <rect width="800" height="600" fill="url(#bgGlow)" />
  <circle cx="190" cy="170" r="55" fill="#D99B3C" opacity="0.12" />
  <circle cx="620" cy="140" r="70" fill="#D99B3C" opacity="0.09" />
  <circle cx="650" cy="280" r="38" fill="#F4C77B" opacity="0.1" />

  <rect x="0" y="455" width="800" height="145" fill="url(#tableGrad)" />
  <line x1="0" y1="455" x2="800" y2="455" stroke="#C89D54" stroke-opacity="0.22" stroke-width="1" />

  <ellipse cx="400" cy="488" rx="125" ry="22" fill="#050504" opacity="0.85" />
  <ellipse cx="400" cy="482" rx="92" ry="15" fill="#9E7638" />
  <ellipse cx="400" cy="479" rx="88" ry="13" fill="#231D15" stroke="#C89D54" stroke-width="1.5" />

  <g transform="translate(470, 155) rotate(18)">
    <circle cx="0" cy="0" r="52" fill="#D9822B" />
    <circle cx="0" cy="0" r="45" fill="#F2B857" />
    <circle cx="0" cy="0" r="40" fill="#E39632" />
    <line x1="-40" y1="0" x2="40" y2="0" stroke="#F8D99B" stroke-width="2" />
    <line x1="0" y1="-40" x2="0" y2="40" stroke="#F8D99B" stroke-width="2" />
    <line x1="-28" y1="-28" x2="28" y2="28" stroke="#F8D99B" stroke-width="2" />
    <line x1="-28" y1="28" x2="28" y2="-28" stroke="#F8D99B" stroke-width="2" />
    <circle cx="0" cy="0" r="6" fill="#F8D99B" />
  </g>

  <line x1="345" y1="95" x2="435" y2="450" stroke="#D4AF37" stroke-width="6" stroke-linecap="round" />
  <line x1="343" y1="95" x2="433" y2="450" stroke="#FFF1C9" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />

  <path d="M315 155 L485 155 L468 468 C467 476 438 482 400 482 C362 482 333 476 332 468 Z" fill="#FFFFFF" fill-opacity="0.06" stroke="#E5D3B3" stroke-opacity="0.45" stroke-width="2" />
  <path d="M319 195 L481 195 L466 458 C465 466 437 471 400 471 C363 471 335 466 334 458 Z" fill="url(#drinkGrad)" />
  <ellipse cx="400" cy="195" rx="81" ry="11" fill="#F1BA63" opacity="0.85" />

  <g fill="#FFFFFF" fill-opacity="0.24" stroke="#FFF7E8" stroke-opacity="0.45" stroke-width="1.2">
    <polygon points="345,215 385,202 398,242 355,254" />
    <polygon points="405,210 452,200 460,245 412,255" />
    <polygon points="355,270 398,260 408,302 362,312" />
    <polygon points="410,275 450,264 456,308 415,316" />
    <polygon points="365,332 412,322 418,365 372,372" />
  </g>

  <path d="M370 280 C370 262 395 258 402 275 C395 292 370 295 370 280 Z" fill="#2E6F40" opacity="0.85" />
  <path d="M415 345 C415 327 440 323 447 340 C440 357 415 360 415 345 Z" fill="#245C34" opacity="0.85" />

  <g fill="#FFF5E1" opacity="0.65">
    <circle cx="368" cy="420" r="2.2" />
    <circle cx="374" cy="392" r="1.8" />
    <circle cx="385" cy="355" r="2.5" />
    <circle cx="422" cy="430" r="2" />
    <circle cx="430" cy="388" r="2.8" />
    <circle cx="412" cy="310" r="1.9" />
    <circle cx="395" cy="245" r="2.4" />
    <circle cx="438" cy="230" r="1.8" />
  </g>

  <g transform="translate(360, 145)">
    <path d="M0 35 C-25 10 -15 -22 15 -18 C25 5 15 30 0 35 Z" fill="#3B8B51" />
    <path d="M5 32 C25 8 55 5 58 28 C38 42 18 40 5 32 Z" fill="#2D7240" />
    <path d="M-5 35 C-32 28 -42 5 -22 -8 C-5 2 0 22 -5 35 Z" fill="#4BA062" />
    <path d="M0 35 L10 -10" stroke="#68BD7E" stroke-width="1.2" opacity="0.7" />
  </g>

  <path d="M315 155 L485 155 L468 468 C467 476 438 482 400 482 C362 482 333 476 332 468 Z" fill="url(#glassHighlight)" />
  <ellipse cx="400" cy="155" rx="85" ry="11" fill="none" stroke="#F5E6C8" stroke-opacity="0.55" stroke-width="1.8" />
  <path d="M334 456 L466 456 L468 470 C467 477 438 482 400 482 C362 482 333 477 332 470 Z" fill="#FFFFFF" fill-opacity="0.16" />
</svg>
`)}`;

export const INITIAL_RESTAURANT_CONFIG: RestaurantConfig = {
  brandName: 'The Royal Kitchen',
  tagline: 'A Taste of Something Special.',
  heroHeadline: 'A Feast for Every Feeling.',
  heroSubheadline:
    'Gather around the table for comforting favourites, bold flavours and moments worth sharing.',
  aboutHeading: 'Food Tastes Better When Shared.',
  aboutIntroParagraph1:
    'At The Royal Kitchen, we believe that a truly memorable meal begins long before the first course arrives at your table. Every dish in our kitchen is freshly prepared to order using hand-selected spices, seasonal produce, and time-honoured culinary techniques that celebrate rich, authentic flavours.',
  aboutIntroParagraph2:
    'Designed as a welcoming sanctuary for families, friends, and discerning diners, our dining room pairs warm, unhurried hospitality with refined comfort. Whether you are gathering for an intimate evening dinner or a celebratory feast, we invite you to slow down and savour every moment.',
  verifiedAddress: RESTAURANT_CONTACT_CONFIG.verifiedAddress,
  latitude: RESTAURANT_CONTACT_CONFIG.latitude,
  longitude: RESTAURANT_CONTACT_CONFIG.longitude,
  openingHours: '11:00 AM – 11:00 PM',
  openingDays: 'Open Daily · Lunch & Dinner',
  phoneDisplay: RESTAURANT_CONTACT_CONFIG.phoneDisplay,
  phoneDial: RESTAURANT_CONTACT_CONFIG.phoneE164,
  whatsappNumberInternational:
    RESTAURANT_CONTACT_CONFIG.whatsappNumberInternational,
  whatsappDefaultMessage: RESTAURANT_CONTACT_CONFIG.whatsappDefaultMessage,
  developerStudioName: 'Farhan Web Studio',
  developerCreditText: 'Website concept and development by Farhan Web Studio.',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All Favourites',
  'Starters',
  'Main Course',
  'Desserts',
  'Drinks',
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'starter-golden-samosas',
    name: 'Golden Samosas',
    category: 'Starters',
    priceInr: 149,
    description:
      'Crisp, golden-flaky hand-folded pastry parcels filled with spiced mashed potatoes, roasted cumin, and green peas, accompanied by house-ground mint-coriander and sweet tamarind chutneys.',
    servingNote: '4 Pieces · House Chutneys',
    dietaryLabel: 'Vegetarian',
    imageUrl: '/src/assets/images/starter_golden_samosas_1796918702296.jpg',
    imageAlt:
      'Golden Samosas served on a dark matte ceramic plate with mint and tamarind chutneys in brass bowls',
    isSignature: true,
  },
  {
    id: 'starter-paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Starters',
    priceInr: 249,
    description:
      'Artisanal cottage cheese cubes marinated overnight in hung curd, Kashmiri chilli, and roasted ajwain, skewered with crisp bell peppers and red onions and char-grilled in our clay tandoor.',
    servingNote: '6 Skewered Pieces · Charred Lime',
    dietaryLabel: 'Vegetarian · Tandoor Roasted',
    imageUrl: '/src/assets/images/starter_paneer_tikka_1796918705245.jpg',
    imageAlt:
      'Smoky tandoor-charred Paneer Tikka skewers with roasted peppers, onions, fresh micro-cilantro, and lime',
    isSignature: true,
  },
  {
    id: 'main-royal-veg-curry',
    name: 'Royal Veg Curry',
    category: 'Main Course',
    priceInr: 289,
    description:
      'Garden-fresh seasonal vegetables and tender paneer simmered in a velvety golden gravy of slow-roasted cashews, saffron strands, and aromatic whole spices, finished with a swirl of fresh cream.',
    servingNote: 'Serves 2 · Rich Cashew & Saffron Gravy',
    dietaryLabel: 'Vegetarian · Chef’s Special',
    imageUrl: '/src/assets/images/main_royal_veg_curry_1796918705919.jpg',
    imageAlt:
      'Royal Veg Curry in a hammered bronze bowl garnished with cream and herbs alongside warm garlic naan',
    isSignature: false,
  },
  {
    id: 'main-royal-dum-biryani',
    name: 'Royal Dum Biryani',
    category: 'Main Course',
    priceInr: 329,
    description:
      'Fragrant aged long-grain basmati rice layered with spice-braised vegetables, crispy golden birista onions, toasted cashews, fresh mint, and pure saffron, slow-steamed in a sealed clay handi.',
    servingNote: 'Clay Handi · Served with Burani Raita',
    dietaryLabel: 'Vegetarian · Traditional Dum',
    imageUrl: '/src/assets/images/main_royal_dum_biryani_1796918706475.jpg',
    imageAlt:
      'Fragrant Royal Dum Biryani served in a traditional dark clay handi pot with saffron rice, cashews, and raita',
    isSignature: true,
  },
  {
    id: 'dessert-chocolate-delight',
    name: 'Chocolate Delight',
    category: 'Desserts',
    priceInr: 179,
    description:
      'Silky dark chocolate ganache tart paired with a warm molten chocolate fondant center, dusted with single-origin cocoa, roasted pistachio crumble, and a delicate accent of edible gold.',
    servingNote: 'Served Warm · Molten Ganache',
    dietaryLabel: 'Artisanal Dessert',
    imageUrl: '/src/assets/images/dessert_chocolate_delight_1796918708063.jpg',
    imageAlt:
      'Chocolate Delight dark ganache tart and warm molten cake with roasted pistachio crumble and gold leaf accent',
    isSignature: true,
  },
  {
    id: 'drink-seasonal-cooler',
    name: 'Seasonal Cooler',
    category: 'Drinks',
    priceInr: 129,
    description:
      'A refreshing house-crafted botanical cooler blending sun-ripened Alphonso citrus cordial, crushed garden mint leaves, a whisper of roasted cumin, and chilled sparkling water over crushed ice.',
    servingNote: '350 ml · House Botanical Infusion',
    dietaryLabel: 'Chilled Refresher',
    imageUrl: SEASONAL_COOLER_ARTWORK,
    imageAlt:
      'Chilled Seasonal Cooler in a crystal highball glass with citrus wheel, crushed ice, and fresh garden mint',
    isSignature: false,
  },
];

export const ABOUT_PILLARS = [
  {
    number: '01.',
    title: 'Freshly Prepared to Order',
    description:
      'Every starter, curry, and handi biryani is prepared fresh when ordered, preserving the natural crunch of vegetables and the volatile aroma of whole roasted spices.',
  },
  {
    number: '02.',
    title: 'Quality Ingredients & Authentic Spices',
    description:
      'We source farm-fresh produce, aged long-grain basmati rice, pure saffron, and stone-ground spice blends crafted in-house without artificial shortcuts.',
  },
  {
    number: '03.',
    title: 'Comfortable Dining & Memorable Moments',
    description:
      'Thoughtful lighting, generous table spacing, and attentive hospitality create a warm setting where conversations flow easily and every meal feels like an occasion.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-table',
    title: 'The Evening Table at The Royal Kitchen',
    category: 'Dining Atmosphere',
    caption:
      'Warm candlelight, handcrafted dark stoneware, and brushed brass tableware set for an intimate shared feast.',
    imageUrl: '/src/assets/images/hero_royal_feast_1796918701210.jpg',
    imageAlt:
      'Candlelit dining room and table setting at The Royal Kitchen featuring dum biryani and artisanal flatbreads',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-dum-biryani',
    title: 'Handi-Sealed Royal Dum Biryani',
    category: 'Signature Dishes',
    caption:
      'Slow-steamed aged basmati infused with saffron, caramelized onions, and whole star anise in traditional earthenware.',
    imageUrl: '/src/assets/images/main_royal_dum_biryani_1796918706475.jpg',
    imageAlt:
      'Close-up of Royal Dum Biryani steaming in an earthenware handi pot with saffron and roasted cashews',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-paneer-tikka',
    title: 'Clay Tandoor Paneer Tikka',
    category: 'Culinary Craft',
    caption:
      'Char-grilled over glowing embers for a delicate smoky crust and tender, spice-marinated center.',
    imageUrl: '/src/assets/images/starter_paneer_tikka_1796918705245.jpg',
    imageAlt:
      'Tandoor-charred Paneer Tikka skewers on dark slate with mint chutney and charred lime',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-veg-curry',
    title: 'Velvety Royal Veg Curry & Garlic Naan',
    category: 'Signature Dishes',
    caption:
      'Rich saffron-cashew gravy paired with blistered, butter-brushed garlic naan straight from the tandoor.',
    imageUrl: '/src/assets/images/main_royal_veg_curry_1796918705919.jpg',
    imageAlt:
      'Royal Veg Curry served in a hammered bronze bowl beside freshly baked garlic naan',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-samosas',
    title: 'Artisan Golden Samosas',
    category: 'Culinary Craft',
    caption:
      'Flaky hand-folded pastry triangles served hot with vibrant emerald mint-coriander and tamarind chutneys.',
    imageUrl: '/src/assets/images/starter_golden_samosas_1796918702296.jpg',
    imageAlt:
      'Crispy Golden Samosas arranged on a dark ceramic plate with two brass chutney bowls',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-chocolate-delight',
    title: 'Artisanal Chocolate Delight',
    category: 'Signature Dishes',
    caption:
      'Rich dark chocolate ganache and warm molten center finished with roasted pistachios and edible gold leaf.',
    imageUrl: '/src/assets/images/dessert_chocolate_delight_1796918708063.jpg',
    imageAlt:
      'Dark chocolate ganache tart and molten lava cake garnished with crushed pistachios and edible gold leaf',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
];
