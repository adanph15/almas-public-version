import { useEffect, useState } from "react";
import { supabase } from '../../utils/supabase'
import type { Category } from "@/types/Category";


export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase
        .from("Category")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        setError(error);
        setLoading(false);
        return;
      }

      setCategories(data ?? []);
      setLoading(false);
    }

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
}