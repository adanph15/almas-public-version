import { FS_URL, fsFetch } from "./config";
import { mapCategory, mapProduct } from "./mappers";
import type {
  CategoryWeb,
  ProductWeb,
  CategoryWithProducts,
  Tag,
  ProductFeature,
  ProductWithDetails,
} from "./types";

async function parseOk<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`FacturaScripts API -> ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getCategories(): Promise<CategoryWeb[]> {
  const res = await fsFetch("/categorywebes?filter[available]=1&sort[name]=ASC");
  const raw = await parseOk<any[]>(res);
  return raw.map(mapCategory);
}

export async function getProductsByCategory(categoryId: number): Promise<ProductWeb[]> {
  const res = await fsFetch(
    `/productwebes?filter[category_id]=${categoryId}&filter[available]=1`
  );
  const raw = await parseOk<any[]>(res);
  return raw.map(mapProduct);
}

export async function getCategoryWithProducts(
  slug: string
): Promise<CategoryWithProducts | null> {
  const res = await fsFetch(`/categorywebes?filter[slug]=${encodeURIComponent(slug)}&limit=1`);
  const raw = await parseOk<any[]>(res);
  if (raw.length === 0) return null;

  const category = mapCategory(raw[0]);
  const products = await getProductsByCategory(category.id);

  return { ...category, products };
}

export async function getFeaturedProducts(): Promise<ProductWeb[]> {
  const res = await fsFetch("/productwebes?filter[featured]=1&filter[available]=1");
  const raw = await parseOk<any[]>(res);
  return raw.map(mapProduct);
}

export async function getTagsForProduct(productId: number): Promise<Tag[]> {
  const [relations, allTags] = await Promise.all([
    parseOk<any[]>(await fsFetch(`/productwebtages?filter[product_id]=${productId}`)),
    parseOk<any[]>(await fsFetch("/tagwebes")),
  ]);

  const tagIds = new Set(relations.map((r) => r.tag_id));

  return allTags
    .filter((t) => tagIds.has(t.id))
    .map((t) => ({ id: t.id, name: t.name, slug: t.slug }));
}

export async function getFeaturesForProduct(productId: number): Promise<ProductFeature[]> {
  const raw = await parseOk<any[]>(
    await fsFetch(`/productfeatures?filter[product_id]=${productId}`)
  );

  return raw
    .map((f) => ({
      id: f.id,
      name: f.name,
      value: f.value,
      unit: f.unit,
      position: Number(f.position ?? 0),
    }))
    .sort((a, b) => a.position - b.position);
}

export interface ProductImage {
  id: number;
  url: string;
  position: number;
}

export async function getOriginalProductImages(idproducto: number): Promise<ProductImage[]> {
  const raw = await parseOk<any[]>(
    await fsFetch(`/productoimagenes?filter[idproducto]=${idproducto}`)
  );

  return raw
    .map((img) => ({
      id: img.id,
      url: `${FS_URL}/${img["download-permanent"]}`,
      position: Number(img.orden ?? 0),
    }))
    .sort((a, b) => a.position - b.position);
}

export async function getImagesByProductMap(): Promise<Map<number, string[]>> {
  const raw = await parseOk<any[]>(await fsFetch("/productoimagenes"));

  const grouped = new Map<number, { url: string; position: number }[]>();
  for (const img of raw) {
    const list = grouped.get(img.idproducto) ?? [];
    list.push({
      url: `${FS_URL}/${img["download-permanent"]}`,
      position: Number(img.orden ?? 0),
    });
    grouped.set(img.idproducto, list);
  }

  const result = new Map<number, string[]>();
  for (const [idproducto, list] of grouped) {
    result.set(
      idproducto,
      list.sort((a, b) => a.position - b.position).map((i) => i.url)
    );
  }
  return result;
}

export async function getProductBySlug(slug: string): Promise<ProductWithDetails | null> {
  const raw = await parseOk<any[]>(
    await fsFetch(`/productwebes?filter[slug]=${encodeURIComponent(slug)}&limit=1`)
  );
  if (raw.length === 0) return null;

  const product = mapProduct(raw[0]);

  const [tagsResult, featuresResult, imagesResult] = await Promise.allSettled([
    getTagsForProduct(product.id),
    getFeaturesForProduct(product.id),
    getOriginalProductImages(product.idproducto),
  ]);

  const tags = tagsResult.status === "fulfilled" ? tagsResult.value : [];
  const features = featuresResult.status === "fulfilled" ? featuresResult.value : [];
  const images =
    imagesResult.status === "fulfilled" ? imagesResult.value.map((i) => i.url) : [];

  return { ...product, tags, features, images };
}

export async function getTagsByProductMap(): Promise<Map<number, Tag[]>> {
  const [relations, allTags] = await Promise.all([
    parseOk<any[]>(await fsFetch("/productwebtages")),
    parseOk<any[]>(await fsFetch("/tagwebes")),
  ]);
 
  const tagsById = new Map(
    allTags.map((t) => [t.id, { id: t.id, name: t.name, slug: t.slug } as Tag])
  );
 
  const map = new Map<number, Tag[]>();
  for (const rel of relations) {
    const tag = tagsById.get(rel.tag_id);
    if (!tag) continue;
 
    const list = map.get(rel.product_id) ?? [];
    list.push(tag);
    map.set(rel.product_id, list);
  }
 
  return map;
}