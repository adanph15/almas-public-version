const pavimentos = [
        { 
            title: "Roble Llanos", 
            price: "29,48 €/m²", 
            img: "/2.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: true
        },
        { 
            title: "Roble Cali", 
            price: "29,48 €/m²", 
            img: "/3.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: false 
        },
        { 
            title: "Roble Medellín", 
            price: "29,48 €/m²", 
            img: "/4.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: true 
        },
        { 
            title: "Roble Santander", 
            price: "29,48 €/m²", 
            img: "/5.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: true 
        },
        { 
            title: "Roble Valle", 
            price: "29,48 €/m²", 
            img: "/6.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: false 
        },
        { 
            title: "Beige Alameda", 
            price: "29,48 €/m²", 
            img: "/7.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: false 
        },
        { 
            title: "Gris Peñol", 
            price: "29,48 €/m²", 
            img: "/8.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: false 
        },
        { 
            title: "Gris Pereira", 
            price: "29,48 €/m²", 
            img: "/9.jpg", 
            description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
            "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
            "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
            "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
            "o clásico.",
            onStock: false 
        },
];

export const PavimentosGrid = () => {
  return (
    <section className="w-full bg-[#0D0D0D] py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {pavimentos.map((product, index) => (
          <a
            key={index}
            href={`/product/1`}
            className="group bg-base-secondary rounded-xl overflow-hidden border border-neutral-800 hover:border-accent transition"
          >
            <div className="h-56 relative overflow-hidden">
              {!product.onStock && (
                    <div className="absolute bottom-3 z-10 right-3 bg-stone-950 text-[#F5F5F5] px-3 py-1 rounded-md">
                      Sin stock
                    </div>
                  )}
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            <div className="p-5 space-y-2 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="font-medium text-xl text-left text-[#F5F5F5] line-clamp-1">
                  {product.title}
                </p>
                <p className="font-medium text-xs text-left line-clamp-3 text-[#9A9A9A]">
                  {product.description}
                </p>
              </div>
              <p className="text-[#CFCFCF] text-right font-semibold text-base">{product.price}</p>
              <div className="flex gap-3 justify-end text-xs items-center">
                <button className="cursor-pointer text-[#9A9A9A] p-2 border border-neutral-700 rounded-md text-text-secondary hover:border-accent hover:text-accent transition">
                  Ver detalles
                </button>
                <button className="cursor-pointer bg-[#E9C886] text-black font-medium rounded-md p-2">
                  Añadir al carrito
                </button>
              </div>
              
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
