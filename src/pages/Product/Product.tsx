import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ErrorPage from "../ErrorPage/ErrorPage";
import { useProduct } from "@/hooks/supabase/useProduct";
import ProductCard from "../Category/components/ProductList/ProductCard/ProductCard";
import { useRelatedProducts } from "@/hooks/supabase/useRelatedProducts";

const Product = () => {
  const { slug } = useParams<{ slug: string }>();

  const { product, loading, error } = useProduct(slug ?? "");
  const {
    products: related,
    loading: relatedLoading,
  } = useRelatedProducts(
    product?.categoryId,
    slug
  );
  const gallery: string[] =
    product?.images && product.images.length > 0
      ? product.images
      : product?.image
        ? [product.image]
        : [];

  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (gallery.length > 0) {
      setActiveImage(gallery[0]);
    }
  }, [product]);

  if (!slug) {
    return <ErrorPage />;
  }

  if (loading && relatedLoading) {
    return <p>Cargando...</p>;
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
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-2 lg:gap-12">

        {/* =========================
            GALERÍA
        ========================== */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#171717] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]">
            <img
              src={activeImage}
              alt={product.name}
              className="aspect-4/3 w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = "/1.jpg";
              }}
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className={`
                    size-20 shrink-0 overflow-hidden rounded-md
                    border transition-all duration-300
                    ${
                      activeImage === image
                        ? "border-[#E9C886] opacity-100"
                        : "border-[#2A2A2A] opacity-50 hover:opacity-100"
                    }
                  `}
                  aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = "/1.jpg";
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* =========================
            INFORMACIÓN
        ========================== */}
        <div className="flex flex-col items-start justify-between rounded-lg border border-[#2A2A2A] bg-[#171717] p-6 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)] sm:p-8">
          <div className="flex flex-col gap-4 w-full">
            <div className="text-left">
              {/* <span className="text-sm font-medium uppercase tracking-[0.15em] text-[#E9C886]">
                {product.category}
              </span> */}

              <h3 className="mt-3 font-sans! text-3xl font-medium text-[#F5F5F5] lg:text-4xl">
                {product.name}
              </h3>
            </div>

            <div className="flex justify-between items-center gap-2 w-full">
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
              <p className="mt-4 text-2xl font-medium text-[#E9C886]">
                {product.price.toFixed(2)} €
              </p>
            </div>
            <div className="h-px w-full bg-[#2A2A2A]" />
            <p className=" text-base text-left leading-7 text-[#A8A8A8]">
              {product.description}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled
              className="
                w-full
                cursor-not-allowed
                rounded-lg
                border border-[#E9C886]/20
                bg-[#E9C886]/40
                px-8
                py-3
                text-black/50
              "
            >
              Compra online próximamente
            </button>

            <p className="mt-3 text-center text-xs text-neutral-600">
              Actualmente ofrecemos información sobre nuestros productos.
              La compra online estará disponible próximamente.
            </p>
          </div>
        </div>
      </div>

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