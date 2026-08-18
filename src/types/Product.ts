export type CategorySlug =
  | "pavimentos"
  | "rodapies-perfiles"
  | "paneles-decorativos"
  | "jardines-verticales";

export interface Product {
  id: string;
  slug: string;

  title: string;
  description: string;

  price: number;
  priceUnit?: "m²" | "ml" | "unidad" | "pack";

  image: string;
  images?: string[];

  onStock: boolean;

  category: CategorySlug;
  subcategory?: string;

  featured?: boolean;
}