import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import type { Product } from "@/types/Product";


export function useProductsByCategory(categoryId: number | null) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setProducts([]);
      setLoading(false);
      return;
    }

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("Product")
        .select("*")
        .eq("categoryId", categoryId);

      if (error) {
        setError(error);
        setProducts([]);
      } else {
        setProducts(data ?? []);
      }

      setLoading(false);
    }

    fetchProducts();
  }, [categoryId]);

  return {
    products,
    loading,
    error,
  };
}