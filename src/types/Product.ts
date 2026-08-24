export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  images: string[];
  stock: number;
  categoryId: number;
  featured: boolean;
}
