import "./ProductList.css";
import ProductCard from "./ProductCard/ProductCard";
import type { ProductWeb } from "@/facturascripts/types";
import { useImagesByProduct, useTagsByProduct } from "@/hooks/useTiendaWeb";
import { Link } from "react-router-dom";

type ProductListProps = {
  products: ProductWeb[];
}

const ProductList = ({ products }: ProductListProps) => {
  const { tagsByProduct } = useTagsByProduct();
  const { imagesByProduct } = useImagesByProduct();

  return (
    <section className="product-list ">
      <div className="product-list-container">
        {products.length === 0 ? (
          <div className="col-span-full flex min-h-80 items-center justify-center rounded-3xl border border-[#2A2A2A] bg-[radial-gradient(circle_at_top,rgba(233,200,134,0.12),transparent_55%)] px-6 py-16 text-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E9C886]">
                Catálogo temporalmente vacío
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-3xl">
                Productos no disponibles en este momento
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#B8B8B8] sm:text-base">
                Inténtalo de nuevo más tarde o ponte en contacto con nuestro equipo para ayudarte con tu proyecto.
              </p>
              <Link
                to="/#contacto"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#E9C886] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D0D0D] transition-colors duration-200 hover:bg-[#F1D9BD]"
              >
                Contactar con nuestro equipo
              </Link>
            </div>
          </div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              tags={tagsByProduct.get(product.id) ?? []}
              images={imagesByProduct.get(product.idproducto) ?? []}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default ProductList;
