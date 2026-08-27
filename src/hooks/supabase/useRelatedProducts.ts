import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import type { Product } from "@/types/Product";

export function useRelatedProducts(
  categoryId?: number,
  excludeSlug?: string
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchRelatedProducts() {
      if (!categoryId) {
        setProducts([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      let query = supabase
        .from("Product")
        .select("*")
        .eq("categoryId", categoryId)
        .limit(4);

      if (excludeSlug) {
        query = query.neq("slug", excludeSlug);
      }

      const { data, error } = await query;

      if (error) {
        setError(error);
        setProducts([]);
      } else {
        const productsWithImages = (data ?? []).map((product: Product) => ({
          ...product,
          images: (product.images ?? []).map((path: string) => {
            return supabase.storage
              .from("Alma'sImages")
              .getPublicUrl(path)
              .data.publicUrl;
          }),
        }));

        setProducts(productsWithImages);
      }

      setLoading(false);
    }

    fetchRelatedProducts();
  }, [categoryId, excludeSlug]);

  return {
    products,
    loading,
    error,
  };
}