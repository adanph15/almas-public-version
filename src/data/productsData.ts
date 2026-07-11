import type { Product } from "@/types/Product";
import { categoryData } from "./categoryData"; // ajusta la ruta

export const allProducts: Product[] = Object.values(categoryData)
  .flatMap((category) => category.products);