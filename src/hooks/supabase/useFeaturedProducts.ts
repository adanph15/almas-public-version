import useSWR from "swr";
import { supabase } from "../../utils/supabase";
import type { ProductWeb } from "@/facturascripts/types";

const fetcher = async (key: string) => {
  // Format: "featuredProducts:excludeSlug" where excludeSlug is optional
  const excludeSlug = key.split(":")[1] || undefined;
  let query = supabase
    .from("Product")
    .select("*")
    .eq("featured", true);

  if (excludeSlug) {
    query = query.neq("slug", excludeSlug);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
};

export function useFeaturedProducts(excludeSlug?: string) {
  const keyString = `featuredProducts:${excludeSlug || ""}`;
  const { data: products = [], error, isLoading } = useSWR(
    keyString,
    fetcher,
    { revalidateOnFocus: false }
  );

  return {
    products: products as ProductWeb[],
    loading: isLoading,
    error: error as Error | null,
  };
}