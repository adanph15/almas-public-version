import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ErrorPage from "../ErrorPage/ErrorPage";
import ProductCard from "../Category/components/ProductList/ProductCard/ProductCard";
import { useRelatedProducts } from "@/hooks/supabase/useRelatedProducts";
import { PageLoader } from "@/layouts/MainLayout";
import { useProduct } from "@/hooks/useTiendaWeb";

const Product = () => {
  const { slug } = useParams<{ slug: string }>();

  const { product, loading, error } = useProduct(slug ?? "");

  const {
    products: related,
    loading: relatedLoading,
  } = useRelatedProducts(product?.category_id, slug);

  const gallery: string[] = product?.images ?? [];

  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (gallery.length > 0) {
      setActiveImage(gallery[0]);
    } else {
      setActiveImage("");
    }
  }, [product]);

  if (!slug) {
    return <ErrorPage />;
  }

  if (loading || relatedLoading) {
    return <PageLoader />;
  }

  if (error) {
    return <ErrorPage />;
  }

  if (!product) {
    return (
      <section>
        <h1>Producto no encontrado</h1>

        <Link to="/">
          Volver al inicio
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full py-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:items-start lg:gap-10">
        {/* =========================
            GALERÍA
        ========================== */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#121212] shadow-[0_18px_60px_rgba(0,0,0,0.28)]">
            {activeImage ? (
              <img
                src={activeImage}
                alt={product.name || "Product image"}
                className="aspect-4/3 h-full w-full object-cover object-center"
              />
            ) : (
              <img
                src="/2.jpg"
                alt={product.name || "Product image"}
                className="aspect-4/3 w-full object-cover"
              />
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className={`
                    size-20 shrink-0 overflow-hidden rounded-xl border transition-all duration-300
                    ${
                      activeImage === image
                        ? "border-[#E9C886] opacity-100 shadow-[0_0_0_1px_rgba(233,200,134,0.2)]"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }
                  `}
                  aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* =========================
            INFORMACIÓN
        ========================== */}
        <div className="flex flex-col items-start justify-between rounded-[28px] border border-white/10 bg-[#121212]/90 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.28)] sm:p-8 lg:self-start">
          <div className="flex w-full flex-col gap-4">
            <div className="text-left">
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-[#F5F5F5] lg:text-4xl">
                {product.name}
              </h3>
            </div>

            <div className="flex w-full items-center justify-between gap-2">
              {product.stock ? (
                <span className="inline-flex items-center gap-2 text-sm text-green-400">
                  <span className="size-2 rounded-full bg-green-400" />
                  Disponible
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-neutral-500">
                  <span className="size-2 rounded-full bg-neutral-500" />
                  No disponible actualmente
                </span>
              )}

              <p className="my-4 text-2xl font-semibold tracking-[-0.04em] text-[#E9C886]">
                {product.price.toFixed(2)} €
              </p>
            </div>

              {product.tags.length > 0 && (
                <>
                  <div className="h-px w-full bg-white/10" />
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center rounded-full border border-[#E9C886]/35 bg-[#E9C886]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#E9C886]"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </>
              )}

            <div className="h-px w-full bg-white/10" />

            <p className="text-left text-sm leading-7 text-[#A8A8A8]">
              {product.description}
            </p>
            <div className="mb-4 h-px w-full bg-white/10" />
          </div>

          <div className="flex w-full flex-col gap-2">
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-full border border-[#E9C886]/25 bg-[#E9C886]/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#E9C886]/70"
            >
              Compra online próximamente
            </button>

            <p className="mt-3 text-center text-xs uppercase tracking-[0.12em] text-neutral-500">
              Actualmente ofrecemos información sobre nuestros productos.
            </p>
          </div>
        </div>
      </div>


      {product.features && product.features.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-6">
          <div className="flex flex-col items-center justify-center gap-1">
            <span className="text-sm font-medium uppercase tracking-[0.15em] text-[#E9C886]">
              Características
            </span>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#121212]/80 shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/3">
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#E9C886] sm:px-6">
                    Característica
                  </th>
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#E9C886] sm:px-6">
                    Valor
                  </th>
                  <th className="px-5 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#E9C886] sm:px-6">
                    Unidad
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.features.map((feature) => (
                      <tr
                        key={feature.id}
                        className="border-b border-white/10 last:border-b-0 transition-colors hover:bg-[#E9C886]/6"
                      >
                    <th className="px-5 py-4 text-sm font-medium text-[#F5F5F5] sm:px-6">
                      {feature.name}
                    </th>
                    <td className="px-5 py-4 text-sm leading-6 text-[#A8A8A8] sm:px-6">
                      {feature.value}
                    </td>
                    <td className="px-5 py-4 text-sm leading-6 text-[#A8A8A8] sm:px-6">
                      {feature.unit ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================
          PRODUCTOS RELACIONADOS
      ========================== */}
      {!relatedLoading && related.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-6">
          <div className="flex flex-col items-center justify-center gap-1">
            <span className="text-sm font-medium uppercase tracking-[0.15em] text-[#E9C886]">
              Descubre más
            </span>

            <h2 className="mt-2 text-2xl font-medium text-[#F5F5F5]">
              También te puede interesar
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.slice(0, 4).map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Product;