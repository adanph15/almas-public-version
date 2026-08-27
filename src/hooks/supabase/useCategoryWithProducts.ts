import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import type { Category } from "@/types/Category";
import type { Product } from "@/types/Product";

export interface CategoryWithProducts extends Category {
  products: Product[];
}

export function useCategoryWithProducts(slug: string) {
  const [category, setCategory] =
    useState<CategoryWithProducts | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<Error | null>(null);

  useEffect(() => {
    if (!slug) {
      setCategory(null);
      setLoading(false);
      return;
    }

    async function fetchCategory() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("Category")
        .select(`
          *,
          products:Product(*)
        `)
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        setError(error);
        setCategory(null);
        setLoading(false);
        return;
      }

      if (!data) {
        setCategory(null);
        setLoading(false);
        return;
      }

      const products = data.products.map((product: Product) => ({
        ...product,
        images: (product.images ?? []).map((path: string) => {
          return supabase.storage
            .from("Alma'sImages")
            .getPublicUrl(path)
            .data.publicUrl;
        }),
      }));

      setCategory({
        ...data,
        products,
      } as CategoryWithProducts);

      setLoading(false);
    }

    fetchCategory();
  }, [slug]);

  return {
    category,
    loading,
    error,
  };
}