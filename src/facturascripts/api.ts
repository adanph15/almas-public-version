import { fsFetch } from "./config";
import { mapCategory, mapProduct } from "./mappers";
import type { CategoryWeb, CategoryWithProducts, ProductFeature, ProductWeb, ProductWithDetails, Tag } from "./types";

async function parseOk<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`FacturaScripts API -> ${res.status}`);
  }
  return res.json() as Promise<T>;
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

export async function getTagsForProduct(productId: number): Promise<Tag[]> {
  const [relations, allTags] = await Promise.all([
    parseOk<any[]>(
      await fsFetch(`/productwebtages?filter[product_id]=${productId}`)
    ),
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

export async function getProductBySlug(slug: string): Promise<ProductWithDetails | null> {
  const raw = await parseOk<any[]>(
    await fsFetch(`/productwebes?filter[slug]=${encodeURIComponent(slug)}&limit=1`)
  );

  if (raw.length === 0) {
    return null;
  }

  const product = mapProduct(raw[0]);

  // allSettled en vez de all: si falla la peticion de tags o de features,
  // no queremos que eso tire abajo la pagina entera del producto (que si
  // se cargo bien). Para lo que haya fallado, nos quedamos con [].
  const [tagsResult, featuresResult] = await Promise.allSettled([
    getTagsForProduct(product.id),
    getFeaturesForProduct(product.id),
  ]);

  const tags = tagsResult.status === "fulfilled" ? tagsResult.value : [];
  const features = featuresResult.status === "fulfilled" ? featuresResult.value : [];

  return { ...product, tags, features };
}