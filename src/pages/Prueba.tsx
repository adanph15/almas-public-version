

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


export function Prueba() {
  return (
    <div className="w-full bg-[#0D0D0D] text-white">

      {/* HERO COLECCIÓN */}
      <section className="relative w-full h-[55vh] flex items-end border-b border-[#2A2A2A]">
        <div className="absolute inset-0">
          <img
            src="/prueba.webp"
            className="w-full h-full object-cover"
            alt="Pavimentos"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/50 to-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <p className="text-xs uppercase font-sans! tracking-[0.2em] text-[#9A9A9A] mb-3">
            Colección
          </p>

          <h1 className="text-4xl lg:text-5xl font-semibold text-[#F5F5F5]">
            Pavimentos premium para proyectos modernos
          </h1>
        </div>
      </section>

      {/* DESCRIPCIÓN */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center justify-start gap-8">
        <p className="text-lg max-w-3xl  text-center font-sans! text-[#CFCFCF] leading-relaxed">
          Nuestra colección de pavimentos está diseñada para ofrecer equilibrio
          entre resistencia, estética y precisión técnica. Materiales
          seleccionados para proyectos residenciales y contract donde cada
          detalle importa.
        </p>

        {/* FILTROS (opcional visual) */}
        <div className="flex gap-4 mt-10 text-sm text-[#9A9A9A]">
          <button className="text-[#CFCFCF]">Todos</button>
          <button className="hover:text-[#CFCFCF] transition">Interior</button>
          <button className="hover:text-[#CFCFCF] transition">Exterior</button>
          <button className="hover:text-[#CFCFCF] transition">Piedra</button>
        </div>
      </section>

      {/* GRID PRODUCTOS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {pavimentos.map((product, index) => (
          <a
            key={index}
            href={`/product/1`}
            className="group font-sans! bg-[#1A1A1A] rounded-xl overflow-hidden border border-neutral-800 hover:border-accent transition"
          >
            <div className="h-56 relative overflow-hidden">
              {!product.onStock && (
                    <div className="absolute font-sans! bottom-3 z-10 right-3 bg-stone-950 text-[#F5F5F5] px-3 py-1 rounded-md">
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
                <p className="font-medium font-sans! text-xl text-left text-[#F5F5F5] line-clamp-1">
                  {product.title}
                </p>
                <p className="font-medium font-sans! text-xs text-left line-clamp-3 text-[#9A9A9A]">
                  {product.description}
                </p>
              </div>
              <p className="text-[#CFCFCF] text-right font-semibold text-base">{product.price}</p>
              <div className="flex gap-3 justify-end text-xs items-center">
                <button className="cursor-pointer w-full bg-[#E9C886] text-black font-medium rounded-md p-2">
                  Añadir al carrito
                </button>
              </div>
              
            </div>
          </a>
        ))}

        </div>
      </section>

      {/* BLOQUE FINAL DE CONFIANZA */}
      <section className="border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-sm text-[#9A9A9A] max-w-2xl leading-relaxed">
            Todos nuestros pavimentos cumplen estándares europeos de calidad,
            garantizando durabilidad, estabilidad y un acabado impecable en cada
            instalación.
          </p>
        </div>
      </section>

    </div>
  );
};