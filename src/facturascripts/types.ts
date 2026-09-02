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
  image1: string | null;
  image2: string | null;
  image3: string | null;
  image4: string | null;
  
  images: string[];
}

export interface CategoryWithProducts extends CategoryWeb {
  products: ProductWeb[];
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
}
