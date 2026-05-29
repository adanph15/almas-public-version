import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;

  images: string[];
};

const DEFAULT_PRODUCT: Product = {
  id: "default",
  title: "Pavimento Roble Natural",
  category: "pavimentos",
  description:
    "Acabado elegante con textura realista. Ideal para interiores modernos y proyectos premium"+
    "Acabado elegante con textura realista. Ideal para interiores modernos y proyectos premium."+
    "Acabado elegante con textura realista. Ideal para interiores modernos y proyectos premium."+
    "Acabado elegante con textura realista. Ideal para interiores modernos y proyectos premium."+
    "Acabado elegante con textura realista. Ideal para interiores modernos y proyectos premium.",
  price: 49.99,
  images: ["/100.jpg", "/101.webp", "/102.jpg"],
};

export const products: Product[] = [
  {
    id: "1",
    title: "Pavimento Roble Natural",
    description: "Acabado premium para interiores modernos.",
    price: 49.99,
    category: "pavimentos",
    images: ["/100.jpg", "/101.webp", "/102.jpg"],
  },
  {
    id: "2",
    title: "Pavimento Gris Cemento",
    description: "Estilo industrial elegante y minimalista.",
    price: 39.99,
    category: "pavimentos",
    images: ["/101.webp", "/103.jpg"],
  },
  {
    id: "3",
    title: "Panel Decorativo Piedra",
    description: "Revestimiento premium para paredes.",
    price: 59.99,
    category: "paneles",
    images: ["/102.jpg", "/100.jpg"],
  },
];

const Product = () => {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(DEFAULT_PRODUCT);
  const [activeImage, setActiveImage] = useState<string>(DEFAULT_PRODUCT.images[0]);

//   useEffect(() => {
//     const found = products.find((p) => p.id === id);

//     if (found) {
//       setProduct(found);
//       setActiveImage(found.images[0]);
//     } else {
//       // fallback
//       setProduct(products[0]);
//       setActiveImage(products[0].images[0]);
//     }
//   }, [id]);

  if (!product) return null;

  // 🧠 productos relacionados (misma categoría)
  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <section className="w-full bg-[#0D0D0D] py-10 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12">
        <div className="flex lg:hidden items-center gap-3 justify-between w-full">
            <h1 className="text-2xl w-full text-left text-[#F5F5F5] font-semibold">
                {product.title}
            </h1>
            <p className="text-xl w-full text-[#E9C886] text-right">
                {product.price} €
            </p>
          </div>
        <div className="space-y-4 md:flex gap-4">
          <img
            src={activeImage}
            className="w-full aspect-4/3 max-h-100 object-cover rounded-xl"
          />

          <div className="flex md:flex-col w-full h-25 md:max-w-25 md:h-full gap-3">
            {product.images.map((img) => (
              <img
                key={img}
                src={img}
                onClick={() => setActiveImage(img)}
                className={`size-25 aspect-square object-cover rounded-md cursor-pointer border ${
                  activeImage === img
                    ? "opacity-100"
                    : "opacity-50 hover:opacity-100 transition-opacity duration-500 ease-in-out"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 items-start justify-start">
          <div className="hidden lg:flex items-center gap-3 justify-between w-full">
            <h1 className="text-3xl text-left text-[#F5F5F5] font-semibold">
                {product.title}
            </h1>
            <p className="text-2xl text-[#E9C886] text-left">
                {product.price} €
            </p>
          </div>
          

          <p className="text-[#9A9A9A] text-left">
            {product.description}
          </p>

          

          <button className="px-8 py-3 bg-[#E9C886] hover:bg-[#D9B876] mt-2 cursor-pointer w-full text-black rounded-md">
            Añadir al carrito
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className="text-2xl text-[#CFCFCF] mb-6">
            Productos relacionados
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <a
                key={item.id}
                href={`/product/${item.id}`}
                className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden hover:scale-[1.02] transition"
              >
                <img
                  src={item.images[0]}
                  className="h-48 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="text-[#CFCFCF]">
                    {item.title}
                  </h3>
                  <p className="text-[#9A9A9A] text-sm">
                    {item.price} €
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Product;