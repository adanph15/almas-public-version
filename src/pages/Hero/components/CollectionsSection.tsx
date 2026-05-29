import React from "react";

const collections = [
  {
    title: "Pavimentos",
    description: "Colecciones de suelos para proyectos modernos y duraderos.",
    image: "/100.jpg",
  },
  {
    title: "Rodapiés y perfiles",
    description: "Acabados que elevan el diseño y protegen cada espacio.",
    image: "/101.webp",
  },
  {
    title: "Paneles decorativos",
    description: "Revestimientos que transforman paredes en piezas de diseño.",
    image: "/102.jpg",
  },
  {
    title: "Jardines verticales",
    description: "Naturaleza estética sin mantenimiento para interiores premium.",
    image: "/103.jpg",
  },
];

export const CollectionsSection = () => {
  return (
    <section className="w-full bg-[#0D0D0D] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl text-left lg:text-4xl font-semibold text-[#CFCFCF] mb-10">
          Colecciones
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {collections.map((item) => (
            <div
              key={item.title}
              className="group relative aspect-square rounded-xl overflow-hidden border border-[#2A2A2A] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-105 transition-all duration-500 ease-in-out"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-500 ease-in-out" />

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 transition-all duration-500 ease-in-out">
                <h3 className="text-lg font-medium text-[#CFCFCF] transition-all duration-500 ease-in-out">
                  {item.title}
                </h3>

                <p className="text-sm text-[#9A9A9A] mt-2 hidden translate-y-2 group-hover:flex group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


{/* <div
              key={item.title}
              className="group bg-[#1A1A1A] hover:bg-[#1A1A1A]/75 border border-[#2A2A2A] cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300 text-white"
                />
              </div>

              <div className="p-5 space-y-2">
                <h3 className="text-lg text-left font-medium text-[#CFCFCF]">
                  {item.title}
                </h3>
                <p className="text-sm text-left text-[#9A9A9A]">{item.description}</p>
              </div>
            </div> */}