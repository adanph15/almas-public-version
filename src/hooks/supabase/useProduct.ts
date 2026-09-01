import useSWR from "swr";
import { supabase } from "../../utils/supabase";
import type { ProductWeb } from "@/facturascripts/types";

const getImageUrl = (path: string) => {
  return supabase.storage.from("Alma'sImages").getPublicUrl(path).data.publicUrl;
};

const fetcher = async (key: string) => {
  const slug = key.split(":")[1];
  if (!slug) throw new Error("Invalid slug");

  const { data, error } = await supabase
    .from("Product")
    .select("id,name,price,slug,images,stock,description,categoryId,featured")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  // Map images from storage (single synchronous operation)
  const images = (data.images ?? []).map(getImageUrl);

  return { ...data, images };
};

export function useProduct(slug: string) {
  const { data: product = null, error, isLoading } = useSWR(
    slug ? `product:${slug}` : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 120000 }
  );

  return {
    product: product as ProductWeb | null,
    loading: isLoading,
    error: error as Error | null,
  };
}