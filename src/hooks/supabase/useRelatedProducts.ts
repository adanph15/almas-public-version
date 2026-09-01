import useSWR from "swr";
import { supabase } from "../../utils/supabase";
import type { ProductWeb } from "@/facturascripts/types";

const getImageUrl = (path: string) => {
  return supabase.storage.from("Alma'sImages").getPublicUrl(path).data.publicUrl;
};

const fetcher = async (key: string) => {
  // Parse key format: "relatedProducts:categoryId:excludeSlug"
  const [categoryIdStr, excludeSlug] = key.split(":").slice(1);
  const categoryId = parseInt(categoryIdStr);
  if (isNaN(categoryId)) throw new Error("Invalid categoryId");

  let query = supabase
    .from("Product")
    .select("id,name,price,slug,images,stock,description,categoryId,featured,image")
    .eq("categoryId", categoryId)
    .limit(4);

  if (excludeSlug) {
    query = query.neq("slug", excludeSlug);
  }

  const { data, error } = await query;
  if (error) throw error;

  // Map images from storage (single synchronous operation)
  return (data ?? []).map((product: any) => ({
    ...product,
    images: (product.images ?? []).map(getImageUrl),
  }));
};

export function useRelatedProducts(
  categoryId?: number,
  excludeSlug?: string
) {
  // Format key: "relatedProducts:categoryId:excludeSlug" (excludeSlug is optional)
  const keyString = categoryId ? `relatedProducts:${categoryId}:${excludeSlug || ""}` : null;
  const { data: products = [], error, isLoading } = useSWR(
    keyString,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  return {
    products: products as  ProductWeb[],
    loading: isLoading,
    error: error as Error | null,
  };
}