import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import type { Product as ProductType } from "@/types/Product";
import { allProducts } from "@/data/productsData";

const Product = () => {
  const { slug } = useParams<{ slug: string }>();

  const product = allProducts.find(
    (item: ProductType) => item.slug === slug
  );

  if (!product) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#0D0D0D] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-[#F5F5F5]">
            Producto no encontrado
          </h1>

          <p className="mt-3 text-[#9A9A9A]">
            El producto que buscas no existe o ya no está disponible.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block text-[#E9C886] hover:underline"
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    );
  }

  /*
   * Construimos siempre un array.
   *
   * Si existe images y tiene elementos:
   *   usamos images
   *
   * Si no:
   *   usamos image como única imagen.
   */
  const gallery: string[] =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [activeImage, setActiveImage] = useState<string>(gallery[0]);

  const related = allProducts.filter(
    (item: ProductType) =>
      item.category === product.category &&
      item.id !== product.id
  );

  return (
    <section className="w-full bg-[#0D0D0D] py-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-2 lg:gap-12">

        {/* =========================
            GALERÍA
        ========================== */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl">
            <img
              src={activeImage}
              alt={product.title}
              className="aspect-[4/3] w-full object-cover"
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
                  aria-label={`Ver imagen ${index + 1} de ${product.title}`}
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
        <div className="flex flex-col items-start">
          <span className="text-sm uppercase tracking-[0.15em] text-[#E9C886]">
            {product.category}
          </span>

          <h1 className="mt-3 text-3xl font-semibold text-[#F5F5F5] lg:text-4xl">
            {product.title}
          </h1>

          <p className="mt-4 text-2xl text-[#E9C886]">
            {product.price.toFixed(2)} €
          </p>

          <div className="mt-8 h-px w-full bg-[#2A2A2A]" />

          <p className="mt-8 text-base leading-7 text-[#9A9A9A]">
            {product.description}
          </p>

          {/* =========================
              ESTADO
          ========================== */}
          <div className="mt-8">
            {product.onStock ? (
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
          </div>

          {/* =========================
              COMPRA DESHABILITADA
          ========================== */}
          <button
            type="button"
            disabled
            className="
              mt-8
              w-full
              cursor-not-allowed
              rounded-md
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

      {/* =========================
          PRODUCTOS RELACIONADOS
      ========================== */}
      {related.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-sm uppercase tracking-[0.15em] text-[#E9C886]">
                Descubre más
              </span>

              <h2 className="mt-2 text-2xl font-semibold text-[#F5F5F5]">
                También te puede interesar
              </h2>
            </div>

            <Link
              to={`/coleccion/${product.category}`}
              className="hidden text-sm text-[#9A9A9A] transition-colors hover:text-[#E9C886] sm:block"
            >
              Ver colección →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item: ProductType) => (
              <Link
                key={item.id}
                to={`/producto/${item.slug}`}
                className="
                  group
                  overflow-hidden
                  rounded-xl
                  border
                  border-[#2A2A2A]
                  bg-[#151515]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#E9C886]/40
                "
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      h-52
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                    onError={(event) => {
                      event.currentTarget.src = "/1.jpg";
                    }}
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-medium text-[#F5F5F5]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#E9C886]">
                    {item.price.toFixed(2)} €
                  </p>

                  {!item.onStock && (
                    <p className="mt-2 text-xs text-neutral-600">
                      No disponible actualmente
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <Link
            to={`/coleccion/${product.category}`}
            className="
              mt-8
              block
              text-center
              text-sm
              text-[#9A9A9A]
              transition-colors
              hover:text-[#E9C886]
              sm:hidden
            "
          >
            Ver colección →
          </Link>
        </div>
      )}
    </section>
  );
};

export default Product;