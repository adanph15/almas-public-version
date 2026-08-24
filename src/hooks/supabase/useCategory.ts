import { useEffect, useState } from "react";
import { supabase } from '../../utils/supabase'
import type { Category } from "@/types/Category";

export function useCategory(slug: string) {
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchCategory() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("Category")
        .select("*")
        .eq("slug", slug)
        .maybeSingle()

      if (error) {
        setError(error);
        setCategory(null);
      } else {
        setCategory(data);
      }

      setLoading(false);
    }

    if (slug) {
      fetchCategory();
    }
  }, [slug]);

  return {
    category,
    loading,
    error,
  };
}