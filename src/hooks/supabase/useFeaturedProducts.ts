import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import type { Product } from "@/types/Product";

export function useFeaturedProducts(excludeSlug?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);

      let query = supabase
        .from("Product")
        .select("*")
        .eq("featured", true);

      if (excludeSlug) {
        query = query.neq("slug", excludeSlug);
      }

      const { data, error } = await query;

      if (error) {
        setError(error);
        setProducts([]);
      } else {
        setProducts(data ?? []);
      }

      setLoading(false);
    }

    fetchProducts();
  }, [excludeSlug]);

  return {
    products,
    loading,
    error,
  };
}