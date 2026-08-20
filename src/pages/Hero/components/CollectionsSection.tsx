import { useInView } from "@/hooks/useInView";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

const collections = [
  {
    title: "Pavimentos",
    description: "Colecciones de suelos para proyectos modernos y duraderos.",
    image: "/100.jpg",
    href: "coleccion/pavimentos",
    available: true,
  },
  {
    title: "Rodapiés y perfiles",
    description: "Acabados que elevan el diseño y protegen cada espacio.",
    image: "/101.webp",
    href: "coleccion/rodapies-perfiles",
    available: true,
  },
  {
    title: "Paneles decorativos",
    description: "Revestimientos que transforman paredes en piezas de diseño.",
    image: "/102.jpg",
    href: "coleccion/paneles-decorativos",
    available: true,
  },
  {
    title: "Jardines verticales",
    description: "Naturaleza estética sin mantenimiento para interiores premium.",
    image: "/103.jpg",
    href: "coleccion/jardines-verticales",
    available: false,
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((item, index) => {
            const className = `
              group overflow-hidden rounded-lg border border-[#2A2A2A]
              bg-[#171717] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]
              transition-[transform,box-shadow,border-color] duration-300
              ${item.available
                ? "hover:-translate-y-1 hover:border-[#E9C886]/60 hover:shadow-[0_16px_32px_-14px_rgba(0,0,0,0.95)]"
                : "cursor-not-allowed grayscale-[0.85] opacity-70"
              }
              ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
            `;

            const cardContent = (
              <>
                <div ref={ref} className="relative aspect-4/3 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`
                      absolute inset-0 h-full w-full object-cover
                      transition-transform duration-500 ease-out
                      ${item.available && "group-hover:scale-105"}
                    `}
                  />
                </div>
                <div className="flex min-h-36 flex-col p-5 text-left">
                  <p className="font-sans! text-lg font-medium text-[#F5F5F5]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-5 text-[#A8A8A8]">
                    {item.description}
                  </p>
                  {item.available ? (
                    <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#E9C886]">
                      Ver colección
                      <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  ) : (
                    <span className="mt-auto pt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#8A8A8A]">
                      Próximamente
                    </span>
                  )}
                </div>
              </>
            );

            return item.available ? (
              <Link
                key={item.title}
                to={`/${item.href}`}
                className={className}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={item.title}
                aria-disabled="true"
                className={className}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};