interface CategoryGridProps {
  products: Product[];
}

type Product = {
  id?: string;
  title: string;
  price: number;
  img: string;
  description: string;
  onStock: boolean;
};

const CategoryGrid: React.FC<CategoryGridProps> = ({ products }) => {
  return (
    <section className="w-full py-10 flex">
      {/* <div className="w-1/4 mx-auto px-6 bg-red-200" >
        hopla
      </div> */}
      <div className="max-w-3xl lg:max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-10 lg:grid-cols-4 ">
        {products.map((product, index) => (
          // <a
          //   key={index}
          //   href={`/product/1`}
          //   className="group bg-base-secondary rounded-xl overflow-hidden border border-neutral-800 hover:border-accent transition"
          // >
          //   <div className="h-56 relative overflow-hidden">
          //     {!product.onStock && (
          //           <div className="absolute bottom-3 z-10 right-3 bg-stone-950 text-[#F5F5F5] px-3 py-1 rounded-md">
          //             Sin stock
          //           </div>
          //         )}
          //     <img
          //       src={product.img}
          //       alt={product.title}
          //       className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          //     />
          //   </div>
          //   <div className="p-5 space-y-2 flex flex-col gap-3">
          //     <div className="flex flex-col gap-1">
          //       <p className="font-medium text-xl text-left text-[#F5F5F5] line-clamp-1">
          //         {product.title}
          //       </p>
          //       <p className="font-medium text-xs text-left line-clamp-3 text-[#9A9A9A]">
          //         {product.description}
          //       </p>
          //     </div>
          //     <p className="text-[#CFCFCF] text-right font-semibold text-base">{product.price + " " + "€"}</p>
          //     <div className="flex gap-3 justify-end text-xs items-center">
          //       <button className="cursor-pointer text-[#9A9A9A] p-2 border border-neutral-700 rounded-md text-text-secondary hover:border-accent hover:text-accent transition">
          //         Ver detalles
          //       </button>
          //       <button className="cursor-pointer bg-[#E9C886] text-black font-medium rounded-md p-2">
          //         Añadir al carrito
          //       </button>
          //     </div>
          //   </div>
          // </a>
          <a
            key={index}
            href={`/product/1`}
            className="group bg-[#1A1A1A] overflow-hidden border rounded-lg border-neutral-800 hover:border-accent transition"
          >
            <div className="h-60 relative overflow-hidden">
              {!product.onStock && (
                    <div className="absolute bottom-3 z-10 right-3 bg-stone-950 text-[#F5F5F5] px-3 py-1 rounded-md">
                      Sin stock
                    </div>
                  )}
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-full rounded-t-lg object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-4 space-y-2 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="font-medium text-sm text-left text-[#F5F5F5] line-clamp-1">
                  {product.title}
                </p>
                <p className="font-medium text-sm text-left line-clamp-3 text-[#9A9A9A]">
                  {product.description}
                </p>
              </div>
              <div className="flex gap-3 justify-between items-center">
                <p className="text-[#CFCFCF] text-right font-semibold text-base">{product.price + " " + "€"}</p>

                {/* <button className="cursor-pointer bg-[#E9C886] text-black font-medium rounded-md p-2">
                  Añadir al carrito
                </button> */}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
