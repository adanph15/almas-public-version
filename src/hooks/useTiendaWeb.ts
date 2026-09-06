import {
  getCategories,
  getCategoryWithProducts,
  getFeaturedProducts,
  getFeaturesForProduct,
  getImagesByProductMap,
  getProductBySlug,
  getProductsByCategory,
  getTagsByProductMap,   
  getTagsForProduct,
} from "@/facturascripts/api";
import type { CategoryWeb, CategoryWithProducts, ProductFeature, ProductWeb, ProductWithDetails, Tag } from "@/facturascripts/types";
import useSWR from "swr";


/** Todas las categorias disponibles, ordenadas por nombre. */
export function useCategories() {
  const { data, error } = useSWR<CategoryWeb[]>("categories", getCategories);
  const loading = !data && !error;

  return {
    categories: data ?? [],
    loading,
    error,
  };
}

/** Una categoria (por slug) junto con sus productos. */
export function useCategoryWithProducts(slug: string) {
  const keyString = slug ? `categoryWithProducts:${slug}` : null;

  const { data, error } = useSWR<CategoryWithProducts | null>(keyString, () =>
    getCategoryWithProducts(slug)
  );
  const loading = !!keyString && !data && !error;

  return {
    category: data ?? null,
    products: data?.products ?? [],
    loading,
    error,
  };
}

/** Productos de una categoria concreta (por id). */
export function useProductsByCategory(categoryId?: ProductWeb["category_id"]) {
  const keyString = categoryId ? `productsByCategory:${categoryId}` : null;

  const { data, error } = useSWR<ProductWeb[]>(keyString, () =>
    getProductsByCategory(categoryId as number)
  );
  const loading = !!keyString && !data && !error;

  return {
    products: data ?? [],
    loading,
    error,
  };
}

/**
 * Productos destacados (featured = true), opcionalmente excluyendo uno
 * por slug (por ejemplo el producto que ya se esta viendo).
 */
export function useFeaturedProducts(excludeSlug?: ProductWeb["slug"]) {
  const keyString = `featuredProducts:${excludeSlug || ""}`;

  const { data, error } = useSWR<ProductWeb[]>(keyString, getFeaturedProducts);
  const loading = !data && !error;

  const products = (data ?? []).filter((p) => p.slug !== excludeSlug);

  return {
    products,
    loading,
    error,
  };
}

/**
 * Productos relacionados: misma categoria, excluyendo el producto
 * actual (por slug). Key: "relatedProducts:categoryId:excludeSlug".
 */
export function useRelatedProducts(categoryId?: ProductWeb["category_id"], excludeSlug?: ProductWeb["slug"]) {
  const keyString = categoryId
    ? `relatedProducts:${categoryId}:${excludeSlug || ""}`
    : null;

  const { data, error } = useSWR<ProductWeb[]>(keyString, () =>
    getProductsByCategory(categoryId as number)
  );
  const loading = !!keyString && !data && !error;

  const products = (data ?? []).filter((p) => p.slug !== excludeSlug);

  return {
    products,
    loading,
    error,
  };
}

export function useProductTags(productId?: number) {
  const keyString = productId ? `productTags:${productId}` : null;

  const { data, error } = useSWR<Tag[]>(keyString, () =>
    getTagsForProduct(productId as number)
  );
  const loading = !!keyString && !data && !error;

  return {
    tags: data ?? [],
    loading,
    error,
  };
}

export function useTagsByProduct() {
  const { data, error } = useSWR<Map<number, Tag[]>>(
    "tagsByProduct",
    getTagsByProductMap
  );
  const loading = !data && !error;

  return {
    tagsByProduct: data ?? new Map<number, Tag[]>(),
    loading,
    error,
  };
}

/** Ficha técnica (características) de un producto. */
export function useProductFeatures(productId?: number) {
  const keyString = productId ? `productFeatures:${productId}` : null;

  const { data, error } = useSWR<ProductFeature[]>(keyString, () =>
    getFeaturesForProduct(productId as number)
  );
  const loading = !!keyString && !data && !error;

  return {
    features: data ?? [],
    loading,
    error,
  };
}

export function useProduct(slug: string) {
  const keyString = slug ? `product:${slug}` : null;
 
  const { data, error } = useSWR<ProductWithDetails | null>(keyString, () =>
    getProductBySlug(slug)
  );
  const loading = !!keyString && !data && !error;
 
  return {
    product: data ?? null,
    tags: data?.tags ?? [],
    features: data?.features ?? [],
    images: data?.images ?? [],
    loading,
    error,
  };
}

export function useImagesByProduct() {
  const { data, error } = useSWR<Map<number, string[]>>(
    "imagesByProduct",
    getImagesByProductMap
  );
  const loading = !data && !error;
 
  return {
    imagesByProduct: data ?? new Map<number, string[]>(),
    loading,
    error,
  };
}