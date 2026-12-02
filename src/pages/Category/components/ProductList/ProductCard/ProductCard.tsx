import { memo, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import type { ProductWeb, Tag } from "@/facturascripts/types";

type ProductCardProps = {
  product: ProductWeb;
  tags?: Tag[];
  images?: string[];
};

const EMPTY_TAGS: Tag[] = [];
const EMPTY_IMAGES: string[] = [];

const ProductCard = memo(
  ({
    product,
    tags = EMPTY_TAGS,
    images = EMPTY_IMAGES,
  }: ProductCardProps) => {
    const hasStock = product.stock > 0;

    const isOnSale =
      product.on_sale &&
      product.compare_at_price !== null &&
      product.compare_at_price > product.price;

    const isLowStock =
      hasStock &&
      product.low_stock_threshold !== null &&
      product.stock <= product.low_stock_threshold;

    const imageSrc = images[0];
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const showImage = !!imageSrc && imageSrc !== failedSrc;

    return (
      <article
        className={clsx(
          "group relative overflow-hidden rounded-[28px]",
          "border border-white/10 bg-[#121212]",
          "shadow-[0_14px_45px_rgba(0,0,0,0.18)]",

          !hasStock ?
            "cursor-not-allowed opacity-60 hover:translate-y-0" :
            "transition-transform duration-200 ease-out hover:-translate-y-1"
        )}
      >
        <Link
          to={`/producto/${product.slug}`}
          className="block"
          aria-label={`Ver ${product.name}`}
        >
          <div className="relative aspect-square w-full overflow-hidden">
            {showImage ? (
              <img
                src={imageSrc}
                alt={product.name || "Imagen del producto"}
                loading="lazy"
                decoding="async"
                width={500}
                height={500}
                className={clsx(
                  "h-full w-full object-cover object-center",
                  "bg-[#161616]",
                  "transition-transform duration-200 ease-out",
                  !hasStock ? "grayscale" : "group-hover:scale-[1.03]"
                )}
                onError={() => setFailedSrc(imageSrc)}
              />
            ) : (
              <div className="h-full w-full bg-neutral-700" aria-hidden="true" />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/3 to-black/40"
            />

            {(product.is_new || isOnSale || tags.length > 0) && (
              <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
                {product.is_new && (
                  <span className="rounded-full border border-[#E9C886]/40 bg-[#E9C886]/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E9C886] shadow-md">
                    Nuevo
                  </span>
                )}

                {isOnSale && (
                  <span className="rounded-full border border-[#E9C886]/60 bg-[#E9C886] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0D0D0D] shadow-md">
                    Oferta
                  </span>
                )}

                {tags.length > 0 && (
                  <span className="max-w-37.5 truncate rounded-full border border-white/10 bg-[#0D0D0D]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F3F3F3] shadow-md">
                    {tags[0].name}
                  </span>
                )}
              </div>
            )}

            {!hasStock && (
              <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-[#0D0D0D]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F3F3F3] shadow-md">
                No disponible
              </span>
            )}

            {hasStock && isLowStock && (
              <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-[#0D0D0D]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F3F3F3] shadow-md">
                Últimas unidades
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3 p-5">
            <h3 className="line-clamp-2 text-left text-lg font-semibold tracking-[-0.04em] text-[#F5F5F5]">
              {product.name}
            </h3>

            {product.description && (
              <p className="line-clamp-2 text-left text-sm leading-6 text-[#B8B8B8]">
                {product.description}
              </p>
            )}

            <div className="mt-auto flex items-end justify-between gap-3 pt-2">
              <div className="flex min-w-0 items-baseline gap-2">
                <span className="whitespace-nowrap text-base font-semibold tracking-[-0.04em] text-[#E9C886]">
                  {product.price}€
                </span>

                {isOnSale && (
                  <span className="whitespace-nowrap text-xs text-[#777777] line-through">
                    {product.compare_at_price}€
                  </span>
                )}
              </div>

              <span
                className={clsx(
                  "inline-flex shrink-0 items-center justify-center",
                  "rounded-full border px-3 py-1.5",
                  "text-[10px] font-medium uppercase tracking-[0.18em]",
                  "transition-colors duration-150",
                  !hasStock
                    ? "border-gray-600 bg-gray-800 text-gray-500"
                    : [
                        "border-[#E9C886]/80",
                        "bg-[#E9C886]/8",
                        "text-[#E9C886]",
                        "group-hover:bg-[#E9C886]",
                        "group-hover:text-[#0D0D0D]",
                        "group-hover:font-bold",
                      ]
                )}
              >
                Ver producto
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }
);

ProductCard.displayName = "ProductCard";

export default ProductCard;