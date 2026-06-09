import { useInView } from "@/hooks/useInView";

const collections = [
  {
    title: "Pavimentos",
    description: "Colecciones de suelos para proyectos modernos y duraderos.",
    image: "/100.jpg",
    href: "coleccion/pavimentos",
  },
  {
    title: "Rodapiés y perfiles",
    description: "Acabados que elevan el diseño y protegen cada espacio.",
    image: "/101.webp",
    href: "coleccion/rodapies-perfiles",
  },
  {
    title: "Paneles decorativos",
    description: "Revestimientos que transforman paredes en piezas de diseño.",
    image: "/102.jpg",
    href: "coleccion/paneles-decorativos",
  },
  {
    title: "Jardines verticales",
    description: "Naturaleza estética sin mantenimiento para interiores premium.",
    image: "/103.jpg",
    href: "coleccion/jardines-verticales",
  },
];


export const CollectionsSection = () => {
  const { ref, isVisible } = useInView();
  
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl text-left lg:text-4xl font-sans! font-medium text-[#EDEDED] mb-12">
          Colecciones pensadas para el detalle
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {collections.map((item, index) => (
              <a
                key={item.title}
                href={item.href}
                className={`
                  group relative aspect-square rounded-xl overflow-hidden 
                  border border-[#2A2A2A]

                  shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]
                  hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9)]

                  transition-all duration-700 ease-out

                  ${
                    isVisible
                      ? "opacity-100 translate-y-0 scale-100 blur-0"
                      : "opacity-0 translate-y-10 scale-95 blur-[2px]"
                  }
                `}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div ref={ref} className="relative w-full h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      absolute inset-0 w-full h-full object-cover 
                      scale-110 group-hover:scale-105 group-hover:rotate-[0.5deg]
                      transition-all duration-700 ease-out
                    "
                  />
                  <div
                    className="
                      absolute inset-0 
                      bg-linear-to-t from-black/70 via-black/20 to-transparent
                      group-hover:from-black/80 group-hover:via-black/30
                      transition-all duration-500
                    "
                  />
                  <div
                    className="
                      absolute inset-0 opacity-0 group-hover:opacity-100
                      bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]
                      transition-opacity duration-500
                    "
                  />

                  <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
                    <p
                      className="
                        text-lg font-medium text-[#F5F5F5] font-sans!
                        transition-all duration-700 ease-in-out
                        group-hover:scale-[1.03]
                      "
                    >
                      {item.title}
                    </p>
                    <p
                      className="
                        text-sm text-[#A0A0A0] mt-3 font-sans!

                        opacity-0 translate-y-4
                        max-h-0 overflow-hidden

                        group-hover:opacity-100
                        group-hover:translate-y-0
                        group-hover:max-h-20

                        transition-all duration-500 ease-out
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </a>
            ))
          }
        </div>
      </div>
    </section>
  );
};