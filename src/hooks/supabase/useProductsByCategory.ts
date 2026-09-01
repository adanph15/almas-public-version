import useSWR from "swr";
import { supabase } from "../../utils/supabase";
import type { ProductWeb } from "@/facturascripts/types";

const fetcher = async (key: string) => {
  const categoryId = parseInt(key.split(":")[1]);
  if (isNaN(categoryId)) throw new Error("Invalid categoryId");

  const { data, error } = await supabase
    .from("Product")
    .select("*")
    .eq("categoryId", categoryId);

  if (error) throw error;
  return data ?? [];
};

export function useProductsByCategory(categoryId: number | null) {
  const { data: products = [], error, isLoading } = useSWR(
    categoryId ? `productsByCategory:${categoryId}` : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  return {
    products: products as ProductWeb[],
    loading: isLoading,
    error: error as Error | null,
  };
}