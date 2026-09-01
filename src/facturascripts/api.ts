import { fsFetch } from "./config";
import { mapCategory, mapProduct } from "./mappers";
import type { CategoryWeb, CategoryWithProducts, ProductWeb } from "./types";

async function parseOk<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`FacturaScripts API -> ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getCategories(): Promise<CategoryWeb[]> {
  const res = await fsFetch("/categorywebes");
  const raw = await parseOk<any[]>(res);
  return raw.map(mapCategory);
}

export async function getProductsByCategory(categoryId: number): Promise<ProductWeb[]> {
  const res = await fsFetch(`/productwebes?filter[category_id]=${categoryId}`);
  const raw = await parseOk<any[]>(res);
  return raw.map(mapProduct);
}

export async function getCategoryWithProducts(
  slug: string
): Promise<CategoryWithProducts | null> {
  const res = await fsFetch(
    `/categorywebes?filter[slug]=${encodeURIComponent(slug)}&limit=1`
  );
  const raw = await parseOk<any[]>(res);
  if (raw.length === 0) return null;

  const category = mapCategory(raw[0]);
  const products = await getProductsByCategory(category.id);

  return { ...category, products };
}

export async function getFeaturedProducts(): Promise<ProductWeb[]> {
  const res = await fsFetch("/productwebes?filter[featured]=1");
  const raw = await parseOk<any[]>(res);
  return raw.map(mapProduct);
}
