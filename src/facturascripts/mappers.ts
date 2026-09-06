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
    available: !!raw.available,
    is_new: !!raw.is_new,
    on_sale: !!raw.on_sale,
    compare_at_price:
      raw.compare_at_price === null || raw.compare_at_price === undefined
        ? null
        : Number(raw.compare_at_price),
    low_stock_threshold:
      raw.low_stock_threshold === null || raw.low_stock_threshold === undefined
        ? null
        : Number(raw.low_stock_threshold),
  };
}