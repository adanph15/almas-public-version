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
    <section ref={ref} className="w-full bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 text-center">
          
          <div>
            <p className="text-4xl font-sans! font-semibold text-[#E9C886]">
              +{Math.floor(projects)}
            </p>
            <p className="text-sm font-sans! text-[#9A9A9A] mt-2">Proyectos realizados</p>
          </div>

          <div>
            <p className="text-4xl font-sans! font-semibold text-[#E9C886]">
              {rating.toFixed(1)}/5
            </p>
            <p className="text-sm font-sans! text-[#9A9A9A] mt-2">Valoración media</p>
          </div>

          <div>
            <p className="text-4xl font-sans! font-semibold text-[#E9C886]">
              +{Math.floor(years)}
            </p>
            <p className="text-sm font-sans! text-[#9A9A9A] mt-2">Años de experiencia</p>
          </div>

        </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6),0_4px_6px_-4px_rgba(255,255,255,0.05)]"
            >
              {/* Estrellas */}
              <div className="flex mb-4 w-full justify-center text-2xl text-[#E9C886]">
                {"★★★★★"}
              </div>

              <p className="text-sm font-sans! text-[#CFCFCF] mb-4">
                "{item.text}"
              </p>

              <p className="text-xs font-sans! text-[#9A9A9A]">
                — {item.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};