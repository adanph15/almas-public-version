import BentoGrid from "@/components/BentoGrid";

const Pavimentos = () => {
    const products = [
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
  
  
  
  
  
  
    const colectionItems = [
        {
            href: "#",
            title: "On Wood",
            description: "",
            style: "left",
            rowSpan: 1,
            photo: {
                photoUrl: "/20.webp",
                photoStyle: "left"
            }
        },
        {
            href: "#",
            title: "On Stone",
            description: "",
            style: "middle",
            rowSpan: 1,
            photo: {
                photoUrl: "/20.webp",
                photoStyle: "middle"
            }
        },
        {
            href: "#",
            title: "On Wood",
            description: "",
            style: "right",
            rowSpan: 1,
            photo: {
                photoUrl: "/20.webp",
                photoStyle: "right"
            }
        }
    ]
  
    return (
      <div className="my-30 cyber-pattern w-[95%] flex flex-col gap-24 sm:gap-32 items-center justify-center ">
        <div className="overflow-hidden w-full lg:max-w-7xl lg:px-8">
          <div
            className="relative w-full h-170 rounded-lg lg:rounded-4xl overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('/prueba.webp')" }}
          >
            <div className="absolute inset-0 bg-black/65"></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-10 text-white">
              <div className="flex flex-col items-start justify-center">
                <p className="text-5xl text-left font-extrabold text-shadow-lg">
                  Colección de
                </p>
                <p className="text-9xl text-left text-[#E3BE97] text-shadow-lg font-extrabold leading-none">
                  PAVIMENTOS
                </p>
                <p className="max-w-xl text-left mt-6 text-lg">
                  Nuestros suelos no solo son bellos; están diseñados para
                  durar. Gracias al núcleo SPC, son 100% resistentes al agua,
                  dimensionalmente estables y mantienen su forma en cualquier
                  clima.
                </p>
              </div>
            </div>
            <div className="absolute bottom-6 right-6 bg-black/40 border-2 border-[#E3BE97] backdrop-blur-md px-4 py-2 rounded-full text-[#E3BE97] z-10">
              <p className="text-lg text-left font-semibold after:content-['_↗']">
                Garantía y certificaciones
              </p>
            </div>
          </div>
        </div>

        <BentoGrid
          items={colectionItems}
          title="Características principales"
          rows={3}
          columns={3}
        />
        <BentoGrid
          items={colectionItems}
          title="Colecciones"
          rows={1}
          columns={3}
        />

        <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
          <p className=" mt-2 text-center text-4xl font-semibold tracking-tight text-balance text-[#E3BE97] sm:text-5xl">
            Productos
          </p>
          <ul className="flex flex-wrap mt-10 sm:mt-16 gap-4 just lg:justify-center-safe">
            {products.map((product, index) => (
              <li
                key={index}
                className={`${product.onStock ? ' tarjeta bg-stone-800 transition-all ease-in-out duration-500 hover:scale-[102%] hover:bg-stone-900 cursor-pointer' : 'bg-stone-900 cursor-not-allowed'} p-3 border overflow-hidden border-[#000000]/10 lg:w-87 w-75 gap-4 shadow-2xl rounded-xl flex flex-col items-start`}
              >
                <div className="w-full relative aspect-3/2 overflow-hidden rounded-lg">
                  {!product.onStock && (
                    <div className="absolute bottom-3 right-3 bg-stone-950 text-white px-3 py-1 rounded-md">
                      Sin stock
                    </div>
                  )}
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-start justify-center gap-1.5 ">
                  <p className="font-medium text-xl text-white line-clamp-1">
                    {product.title}
                  </p>
                  <p className="font-medium text-xs text-left line-clamp-3 text-[#8A8A8A]">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between w-full">
                  <p className="font-medium text-2xl text-white ">
                    {product.price}
                  </p>
                  <button className="bg-[#E9C886] text-black font-medium rounded-lg p-2">
                    Añadir al carrito
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
};

export default Pavimentos;