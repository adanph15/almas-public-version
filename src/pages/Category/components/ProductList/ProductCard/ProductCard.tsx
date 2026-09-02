import { Link } from "react-router-dom";
import { memo } from "react";
import clsx from "clsx";
import type { ProductWeb, Tag } from "@/facturascripts/types";

type ProductCardProps = {
  product: ProductWeb;
  tags?: Tag[];
};

const ProductCard = memo(({ product, tags = [] }: ProductCardProps) => {
  return (
    <article
      className={clsx(
        "group relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-[#121212]/90",
        "shadow-[0_18px_60px_rgba(0,0,0,0.22)]",
        !product.stock
                  ? "opacity-60"
                  : "transition-[transform,border-color] duration-200 ease-in-out hover:border-[#E9C886]/40"  
      )}
    >
      <Link
        to={`/producto/${product.slug}`}
        className="block"
        aria-label={`Ver ${product.name}`}
      >
        <div className="relative aspect-4/5 w-full overflow-hidden rounded-t-[28px]">
          <img
            src={product.images?.[0] ?? "/9.jpg"}
            alt={product.name || "Product image"}
            loading="lazy"
            decoding="async"
            className={clsx(
              "h-full w-full bg-[#161616] object-cover object-center",
              !product.stock ? "grayscale" : "group-hover:scale-105 transition-transform duration-200 ease-in-out"
            )}
            onError={(event) => {
              event.currentTarget.src = "/9.jpg";
            }}
          />

          {/* Degradado fijo, sin transicion: cambiarlo en cada hover tambien repinta */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.42)_100%)]" />

          {tags.length > 0 && (
            <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-[#E9C886]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-black shadow-lg">
              {tags[0].name}
            </span>
          )}

          {!product.stock && (
            <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-[#0D0D0D]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F3F3F3] shadow-lg">
              No disponible
            </span>
          )}
        </div>

        <div className="flex flex-col gap-3 p-5">
          <h3 className="text-left text-lg font-semibold tracking-[-0.04em] text-[#F5F5F5] line-clamp-2">
            {product.name}
          </h3>

          <p className="text-left text-sm leading-6 text-[#B8B8B8] line-clamp-2">
            {product.description}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-2">
            <span className="text-base font-semibold tracking-[-0.04em] text-[#E9C886]">
              {product.price}€
            </span>

            <span
              className={clsx(
                "inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-200",
                !product.stock
                  ? "border-gray-600 bg-gray-800 text-gray-500 pointer-events-none"
                  : "border-[#E9C886]/80 bg-[#E9C886]/8 text-[#E9C886] hover:bg-[#E9C886] hover:text-[#0D0D0D] hover:font-bold"
              )}
            >
              Ver producto
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
});

export default ProductCard;
