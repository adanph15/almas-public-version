import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    name: "Arquitectura Lumen",
    text: "La calidad de los materiales y el acabado final superaron nuestras expectativas. Perfecto para proyectos premium.",
  },
  {
    name: "Interior Studio",
    text: "Fácil instalación y estética impecable. Nuestros clientes quedan encantados con el resultado.",
  },
  {
    name: "Reformas Atlántico",
    text: "Entrega rápida y asesoramiento profesional en todo momento. Muy recomendable.",
  },
];

export const SocialProof = () => {
  const { ref, isVisible } = useInView();

  const projects = useCountUp(500, 2000, 0, isVisible);
  const rating = useCountUp(4.8, 2000, 0, isVisible);
  const years = useCountUp(10, 2000, 0, isVisible);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden border-y border-[#2A2A2A] bg-[#11100E] px-6 py-18 lg:px-8 lg:py-26"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center flex flex-col gap-4 items-center justify-center lg:mb-14">
          <span className="inline-flex rounded-full border border-[#E9C886]/35 bg-[#E9C886]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9C886]">
            Confianza
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Lo que dicen <span className="text-[#E9C886]">nuestros clientes</span>
          </h2>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { value: `+${Math.floor(projects)}`, label: "Proyectos realizados" },
            { value: `${rating.toFixed(1)}/5`, label: "Valoración media" },
            { value: `+${Math.floor(years)}`, label: "Años de experiencia" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 rounded-[20px] border border-[#2A2A2A] bg-[#111111] px-5 py-4 transition-colors duration-200 hover:border-[#E9C886]/25"
            >
              <div>
                <p className="text-3xl font-semibold tracking-[-0.08em] text-[#F5F5F5] sm:text-4xl">
                  {item.value}
                </p>
              </div>

              <div className="h-11 w-px bg-[#2A2A2A]" />

              <div className="min-w-0 text-left">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#AFAFAF]">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="group rounded-3xl border border-[#2A2A2A] bg-[#111111] p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6),0_4px_6px_-4px_rgba(255,255,255,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E9C886]/40 hover:shadow-[0_25px_50px_rgba(0,0,0,0.32)]"
            >
              <div className="mb-5 flex w-full justify-center gap-1 text-lg text-[#E9C886]">
                {"★★★★★"}
              </div>

              <p className="mb-6 text-sm leading-7 text-[#D8D8D8] sm:text-base">
                “{item.text}”
              </p>

              <div className="border-t border-[#2A2A2A] pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AFAFAF]">
                  {item.name}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};