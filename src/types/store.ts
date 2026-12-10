export type RoutePath =
  | '/'
  | '/shop'
  | '/about'
  | '/terms-and-conditions'
  | '/privacy-policy'
  | '/contact';

export type ProductCategory =
  | 'Pod Systems'
  | 'Vape Cartridges'
  | 'Nic Salts'
  | 'Shortfills'
  | 'Coils';

export type NicotineStrength = '0mg' | '10mg' | '20mg';
export type PgVgRatio = '50/50' | '70/30';

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  priceGbp: number;
  compareAtGbp?: number;
  rating: number;
  reviewCount: number;
  image: string;
  alt: string;
  shortDescription: string;
  description: string;
  flavours: string[];
  nicotineStrengths: NicotineStrength[];
  pgVgRatio?: PgVgRatio;
  capacityMl?: number;
  coilResistance?: string;
  mhraEcId: string;
  inStock: boolean;
  isBestSeller: boolean;
  soldCount: number;
  containsNicotine: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  category: ProductCategory;
  priceGbp: number;
  image: string;
  alt: string;
  flavour: string;
  nicotineStrength: NicotineStrength;
  quantity: number;
  containsNicotine: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: RoutePath;
  ogType?: 'website' | 'product.group';
  schemas: Record<string, unknown>[];
}
