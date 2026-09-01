import { getCategories, getCategoryWithProducts, getFeaturedProducts, getProductsByCategory } from "@/facturascripts/api";
import type { CategoryWeb, CategoryWithProducts, ProductWeb } from "@/facturascripts/types";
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
