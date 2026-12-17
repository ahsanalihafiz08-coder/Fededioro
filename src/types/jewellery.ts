export type DiamondOrigin = 'Natural' | 'Lab Grown';

export type JewelleryCategory = 'Rings' | 'Pendants' | 'Earrings' | 'Bracelets';

export type RingSetting =
  | 'Solitaire'
  | 'Halo'
  | 'Side Stone'
  | 'Trilogy'
  | 'Under Halo'
  | 'Toi-et-Moi'
  | 'Gemstone';

export type DiamondShape =
  | 'Round'
  | 'Oval'
  | 'Emerald'
  | 'Pear'
  | 'Radiant'
  | 'Princess'
  | 'Marquise'
  | 'Heart'
  | 'Cushion';

export type MetalOption =
  | 'Platinum'
  | '18K Yellow Gold'
  | '18K White Gold'
  | '18K Rose Gold';

export type CaratWeightOption =
  | '0.5 CT'
  | '0.75 CT'
  | '1.0 CT'
  | '1.2 CT'
  | '1.5 CT'
  | '2.0 CT'
  | '2.5 CT'
  | '3.0+ CT';

export type LanguageCode = 'en' | 'ar';
export type CurrencyCode = 'AED' | 'GBP' | 'USD' | 'EUR';

export interface ProductSpecs {
  diamondDetails: string;
  metalAndMaterial: string;
  dimensionsAndWeight: string;
  craftsmanship: string;
  certification: string;
  shippingAndReturns: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  galleryImages?: string[];
  category: JewelleryCategory;
  origin: DiamondOrigin;
  setting?: RingSetting;
  shape: DiamondShape;
  carat: CaratWeightOption;
  priceAed: number;
  readyToShip: boolean;
  availabilityLabel: string;
  shortDescription: string;
  description: string;
  metals: MetalOption[];
  defaultMetal: MetalOption;
  ringSizes?: string[];
  accentGemstone?: 'Sapphire' | 'Emerald' | 'Ruby' | 'Aquamarine' | 'Morganite';
  collectionGroup?: string;
  groupOrder?: number;
  specs: ProductSpecs;
  featuredRank: number;
}

export interface CartItem {
  key: string;
  productId: string;
  metal: MetalOption;
  ringSize?: string;
  quantity: number;
}

export interface FilterState {
  category: JewelleryCategory | 'All';
  origin: DiamondOrigin | 'All';
  setting: RingSetting | 'All';
  shape: DiamondShape | 'All';
  metal: MetalOption | 'All';
  carat: CaratWeightOption | 'All';
  priceRange: 'All' | 'Under10k' | '10kTo20k' | '20kTo35k' | 'Over35k';
  availability: 'All' | 'ReadyToShip';
  searchQuery: string;
  collectionGroup?: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
  body: string[];
}

export type AppView =
  | { type: 'home' }
  | { type: 'collection'; title?: string; description?: string }
  | { type: 'product'; productId: string }
  | { type: 'wishlist' };

export type LegalPolicyKey = 'privacy' | 'terms' | 'shipping' | 'returns';
