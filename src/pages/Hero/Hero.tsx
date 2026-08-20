import { useEffect, useState } from 'react';
import "./Hero.css";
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
      className="w-full flex items-center justify-start relative h-svh bg-base bg-cover py-24 border-b border-[#2A2A2A]"
      style={{
        backgroundImage: "url('/hero.jpeg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
  <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/80" />

  <div className="mx-auto relative z-20 px-6 max-w-7xl flex flex-col gap-4 items-center">

    <p className="text-sm font-sans! tracking-[0.2em] uppercase text-gray-200 mb-4">
      Alma's Steps · Arquitectura de superficies
    </p>

    <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-center font-semibold text-gray-100 leading-tight tracking-[0.2em]">
      Materiales que{" "}
      <span className="relative font-serif inline-block">
        transforman
        <span
          className={`
            absolute left-0 -bottom-1 h-0.5 bg-[#E9C886]
            w-0 
            ${mounted ? "animate-underlineWidth" : ""}
          `}
        />
      </span>
      <br />
      espacios con{" "}
      <span className="relative font-serif inline-block">
        elegancia
        <span
          className={`
            absolute left-0 -bottom-1 h-0.5 bg-[#E9C886]
            w-0
            ${mounted ? "animate-underlineWidth" : ""}
          `}
        />
      </span>
    </h1>

    <p className="max-w-5xl text-center text-base font-sans! text-gray-200 text-balance sm:text-lg lg:text-xl">
      Elegancia, resistencia y diseño en cada detalle. Descubre nuestra colección de suelos y paneles SPC creados para transformar espacios con tecnología avanzada, instalación rápida y estética premium. Perfectos para viviendas, locales comerciales y proyectos de interiorismo moderno.
    </p>

    <div className="mt-10 flex gap-10 text-center text-[#9A9A9A] text-xs">
      <div  className="
          transition
          font-sans!
          opacity-0
          animate-[fadeUp_0.6s_ease-out_forwards]
          [animation-delay:350ms]
        "
      >
        <p className="text-gray-100 text-2xl font-sans! font-medium">+{Math.floor(projects)}</p>
        <p className="text-gray-300 text-lg font-sans! font-medium">Proyectos</p>
      </div>
      <div  className="
          transition
          font-sans!
          opacity-0
          animate-[fadeUp_0.6s_ease-out_forwards]
          [animation-delay:350ms]
        "
      >
        <p className="text-gray-100 text-2xl font-sans! font-medium">EU</p>
        <p className="text-gray-300 text-lg font-sans! font-medium">Calidad certificada</p>
      </div>
      <div  className="
          transition
          font-sans!
          opacity-0
          animate-[fadeUp_0.6s_ease-out_forwards]
          [animation-delay:350ms]
        "
      >
        <p className="text-gray-200 text-2xl font-sans! font-medium">{Math.floor(ship)}/{Math.floor(ship2)}</p>
        <p className="text-gray-300 text-lg font-sans! font-medium">Entrega</p>
      </div>
    </div>

  </div>
</section>
  );
};