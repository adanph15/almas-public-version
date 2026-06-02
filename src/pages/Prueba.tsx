

const products = [
  {
    id: 1,
    name: "Pavimento Roble Natural",
    category: "Interior",
    price: "€ / m²",
    image: "/prod1.jpg",
  },
  {
    id: 2,
    name: "Pavimento Cemento Soft",
    category: "Minimal",
    price: "€ / m²",
    image: "/prod2.jpg",
  },
  {
    id: 3,
    name: "Pavimento Piedra Gris",
    category: "Exterior",
    price: "€ / m²",
    image: "/prod3.jpg",
  },
  {
    id: 4,
    name: "Pavimento Roble Oscuro",
    category: "Interior",
    price: "€ / m²",
    image: "/prod4.jpg",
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90" />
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
            >
              {/* imagen */}
              <div className="overflow-hidden rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[320px] object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              {/* info */}
              <div className="mt-4 flex justify-between items-start">
                <div>
                  <p className="text-[#CFCFCF] text-base">
                    {product.name}
                  </p>
                  <p className="text-[#8A8A8A] text-sm">
                    {product.category}
                  </p>
                </div>

                <p className="text-[#CFCFCF] text-sm">
                  {product.price}
                </p>
              </div>
            </div>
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