export type Gender = 'men' | 'women';

export type ProductCategory =
  | 'All'
  | 'Outerwear'
  | 'Tailoring'
  | 'Knitwear'
  | 'Trousers'
  | 'Dresses'
  | 'Shirts';

export type CollectionSlug =
  | 'new-arrivals'
  | 'trending'
  | 'essentials'
  | 'seasonal';

export type ViewRoute =
  | 'home'
  | 'new-arrivals'
  | 'men'
  | 'women'
  | 'collections'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'refunds';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export type InfoModalKey =
  | 'shipping'
  | 'sizing'
  | 'care'
  | 'faq'
  | 'privacy'
  | 'terms'
  | null;

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  price: number;
  gender: Gender;
  category: Exclude<ProductCategory, 'All'>;
  collections: CollectionSlug[];
  image: string;
  imageAlt: string;
  imageNote?: string;
  colors: ColorOption[];
  sizes: string[];
  badge?: string;
  isNew?: boolean;
  isTrending?: boolean;
  description: string;
  composition: string;
  fit: string;
  care: string;
  origin: string;
}

export interface CollectionMeta {
  slug: CollectionSlug;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  image: string;
  imageAlt: string;
  seasonTag: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  color: ColorOption;
  size: string;
  quantity: number;
  sku: string;
}

export interface ToastNotice {
  id: string;
  message: string;
  detail?: string;
  undoLabel?: string;
  onUndo?: () => void;
}
