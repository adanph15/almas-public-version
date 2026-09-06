export interface CategoryWeb {
  id: number;
  created_at: string;
  slug: string | null;
  name: string | null;
  description: string | null;
  image: string | null;
  imageFilename: string | null;
  available: boolean;
}

export interface ProductWeb {
  id: number;
  created_at: string;
  idproducto: number;
  category_id: number;
  slug: string | null;
  name: string | null;
  description: string | null;
  price: number;
  stock: number;
  featured: boolean;
  available: boolean;
  is_new: boolean;
  on_sale: boolean;
  compare_at_price: number | null;
  low_stock_threshold: number | null;
}

export interface Tag {
  id: number;
  name: string | null;
  slug: string | null;
}
 
export interface ProductFeature {
  id: number;
  name: string | null;
  value: string | null;
  unit: string | null;
  position: number;
}
 
export interface ProductWithDetails extends ProductWeb {
  tags: Tag[];
  features: ProductFeature[];
  images: string[];
}
 
export interface CategoryWithProducts extends CategoryWeb {
  products: ProductWeb[];
}