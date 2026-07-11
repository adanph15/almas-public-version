import type { Product } from "@/types/Product";
import "./ProductCard.css";
import { useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ✅ CARD (antes era <a>, ahora clickable) */}
      <div
        onClick={() => setOpen(true)}
        className={`product-card group cursor-pointer ${
          !product.onStock ? "out-of-stock" : ""
        }`}
      >
        <div className="product-card-image-wrapper">
          <img
            src={product.image ?? "/1.jpg"}
            alt={product.title}
            className="product-card-image"
            onError={(e) => {
              e.currentTarget.src = "/1.jpg";
            }}
          />
          <div className="product-card-overlay" />
          <div className="product-card-stock">
            {product.onStock ? "En stock" : "Agotado"}
          </div>
        </div>

        <div className="product-card-content">
          <h3 className="product-card-title">{product.title}</h3>
          <p className="product-card-description">
            {product.description}
          </p>

          <div className="product-card-footer">
            <span className="product-card-price">
              {product.price}€
            </span>
            <button
              className="product-card-button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
            >
              Ver más
            </button>
          </div>
        </div>
      </div>

      {/* ✅ DIALOG */}
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity" />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel className="relative w-full max-w-4xl bg-white p-6 rounded-xl shadow-2xl">
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="size-6" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <img
                  src={product.image ?? "/1.jpg"}
                  alt={product.title}
                  className="rounded-lg object-cover"
                />

                <div>
                  <h2 className="text-2xl font-bold">{product.title}</h2>
                  <p className="text-xl mt-2">{product.price}€</p>

                  <p className="mt-4 text-gray-600">
                    {product.description}
                  </p>

                  <button className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700">
                    Add to bag
                  </button>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default ProductCard;