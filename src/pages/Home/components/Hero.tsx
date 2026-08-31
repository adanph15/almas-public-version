import { useEffect, useState } from 'react';
import { useCountUp } from '@/hooks/useCountUp';

export const useParallax = (strength = 0.2) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * strength);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [strength]);

  return offset;
};

export const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const y = useParallax(0.15);
  const ship = useCountUp(24, 1500, 0, mounted);
  const ship2 = useCountUp(48, 1500, 0, mounted);
  const projects = useCountUp(50, 1500, 0, mounted);

  return (
    <section
      className="relative flex h-svh w-full items-center justify-center overflow-hidden border-b border-[#2A2A2A] bg-[#0D0D0D] py-24"
      style={{
        backgroundImage: "url('/hero.jpeg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.82)_0%,rgba(10,10,10,0.58)_38%,rgba(10,10,10,0.74)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(233,200,134,0.18),transparent_25%)]" />

      <div className="relative z-20 mx-auto flex max-w-7xl flex-col justify-center items-center gap-5 px-6 text-center">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-[#F5F5F5]/80">
          Alma's Steps · Arquitectura de superficies
        </p>

        <h1 className="max-w-5xl text-4xl font-semibold leading-[0.95] tracking-[-0.06em] text-[#F5F5F5] sm:text-5xl lg:text-7xl">
          Materiales que <span className="text-[#E9C886]">transforman</span>
          <br />
          espacios con <span className="text-[#E9C886]">elegancia</span>
        </h1>

        <p className="max-w-4xl text-base leading-7 text-[#D8D8D8] sm:text-lg lg:text-xl">
          Elegancia, resistencia y diseño en cada detalle. Descubre nuestra colección de suelos y paneles SPC creados para transformar espacios con tecnología avanzada, instalación rápida y estética premium.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          <div className="min-w-[160px] rounded-[22px] border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-[#E9C886]/35">
            <p className="text-2xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-3xl">
              +{Math.floor(projects)}
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#AFAFAF]">
              Proyectos
            </p>
          </div>

          <div className="min-w-[160px] rounded-[22px] border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-[#E9C886]/35">
            <p className="text-2xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-3xl">
              EU
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#AFAFAF]">
              Calidad certificada
            </p>
          </div>

          <div className="min-w-[160px] rounded-[22px] border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-sm transition-all duration-300 hover:border-[#E9C886]/35">
            <p className="text-2xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-3xl">
              {Math.floor(ship)}/{Math.floor(ship2)}
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#AFAFAF]">
              Entrega
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};