import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabase";
import type { Product } from "@/types/Product";

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!slug) {
      setProduct(null);
      setLoading(false);
      return;
    }

    async function fetchProduct() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("Product")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        setError(error);
        setProduct(null);
        setLoading(false);
        return;
      }

      if (!data) {
        setProduct(null);
        setLoading(false);
        return;
      }

      const images = (data.images ?? []).map((path: string) => {
        const { data: publicUrlData } = supabase.storage
          .from("Alma'sImages")
          .getPublicUrl(path);

        return publicUrlData.publicUrl;
      });

      setProduct({
        ...data,
        images,
      });

      setLoading(false);
    }

    fetchProduct();
  }, [slug]);

  return {
    product,
    loading,
    error,
  };
}