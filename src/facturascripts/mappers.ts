import { myFilesUrl } from "./config";
import type { CategoryWeb, ProductWeb } from "./types";

export function mapCategory(raw: any): CategoryWeb {
  return {
    id: raw.id,
    created_at: raw.created_at,
    slug: raw.slug,
    name: raw.name,
    description: raw.description,
    image: myFilesUrl(raw.image),
    imageFilename: raw.image,
    available: !!raw.available,
  };
}

export function mapProduct(raw: any): ProductWeb {
  const images = [raw.image1, raw.image2, raw.image3, raw.image4]
    .map((filename: string | null) => myFilesUrl(filename))
    .filter((url): url is string => !!url);

  return {
    id: raw.id,
    created_at: raw.created_at,
    idproducto: raw.idproducto,
    category_id: raw.category_id,
    slug: raw.slug,
    name: raw.name,
    description: raw.description,
    price: Number(raw.price),
    stock: Number(raw.stock),
    featured: !!raw.featured,
    image1: raw.image1,
    image2: raw.image2,
    image3: raw.image3,
    image4: raw.image4,
    images,
  };
}
