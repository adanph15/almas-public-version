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
    // <section
    //   className="w-full flex items-center justify-start relative h-svh bg-base bg-cover py-24 border-b border-[#2A2A2A]"
    //   style={{
    //     backgroundImage: "url('/hero.jpg')",
    //     backgroundPosition: "center",
    //     backgroundSize: "cover",
    //     transform: `translateY(${y * -1}px)`,
    //     transition: "transform 0.1s linear",
    //   }}
    // >   
    //   <div className="absolute inset-0 bg-black/65" />
    //   <div className="mx-auto relative z-20 px-6 max-w-7xl flex flex-col gap-4 items-center">
    //       <p className="text-sm font-sans! tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">
    //         Alma's Steps · Arquitectura de superficies
    //       </p>
    //       <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-center font-semibold text-[#F5F5F5] leading-tight tracking-[0.2em]">
    //         Materiales que {" "}
    //         <span className="relative font-serif inline-block">
    //           transforman
    //           <span
    //             className={`
    //               absolute left-0 -bottom-1 h-0.5 bg-[#E9C886]
    //               w-0 
    //               ${mounted ? "animate-underlineWidth" : ""}
    //             `}
    //           />
    //         </span>
    //         <br /> 
    //         espacios con {" "}
    //         <span className="relative font-serif inline-block">
    //           elegancia
    //           <span
    //             className={`
    //               absolute left-0 -bottom-1 h-0.5 bg-[#E9C886]
    //               w-0
    //               ${mounted ? "animate-underlineWidth" : ""}
    //             `}
    //           />
    //         </span>
    //       </h1>

    //       <p className="text-base font-sans! sm:text-lg lg:text-xl text-center text-[#CFCFCF]">
    //         Colecciones de pavimentos, paneles y acabados pensadas para
    //         <br />
    //         elevar cada espacio con elegancia y carácter.
    //       </p>

    //       <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
    //         <button
    //           className="
    //             px-8 py-3 bg-neutral-900 text-white rounded-md text-sm font-medium
    //             hover:bg-neutral-800 transition
    //             font-sans!
    //             opacity-0 translate-y-4
    //             animate-[fadeUp_0.6s_ease-out_forwards]
    //             [animation-delay:200ms]
    //           "
    //         >
    //           Ver pavimentos
    //         </button>
    //         <button
    //           className="
    //             px-8 py-3 border bg-[#F1D9BD] border-neutral-300 text-neutral-800 rounded-md text-sm font-medium
    //             hover:border-neutral-400 transition
    //             font-sans!
    //             opacity-0 translate-y-4
    //             animate-[fadeUp_0.6s_ease-out_forwards]
    //             [animation-delay:350ms]
    //           "
    //         >
    //           Colecciones de diseño
    //         </button>
    //       </div>
    //   </div>
    // </section>
    <section
      className="w-full flex items-center justify-start relative h-svh bg-base bg-cover py-24 border-b border-[#2A2A2A]"
      style={{
        backgroundImage: "url('/hero.jpg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
        // transform: `translateY(${y * -1}px)`,
        // transition: "transform 0.1s linear",
      }}
    >
  <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/80" />

  <div className="mx-auto relative z-20 px-6 max-w-7xl flex flex-col gap-4 items-center">

    <p className="text-sm font-sans! tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">
      Alma's Steps · Arquitectura de superficies
    </p>

    <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-center font-semibold text-[#F5F5F5] leading-tight tracking-[0.2em]">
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

    <p className="text-base font-sans! sm:text-lg lg:text-xl text-center text-[#CFCFCF]">
      Colecciones de pavimentos, paneles y acabados pensadas para
      <br />
      elevar cada espacio con elegancia y carácter.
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
        <p className="text-[#CFCFCF] text-2xl font-sans! font-medium">+{Math.floor(projects)}</p>
        <p className="text-[#9A9A9A] text-lg font-sans! font-medium">Proyectos</p>
      </div>
      <div  className="
          transition
          font-sans!
          opacity-0
          animate-[fadeUp_0.6s_ease-out_forwards]
          [animation-delay:350ms]
        "
      >
        <p className="text-[#CFCFCF] text-2xl font-sans! font-medium">EU</p>
        <p className="text-[#9A9A9A] text-lg font-sans! font-medium">Calidad certificada</p>
      </div>
      <div  className="
          transition
          font-sans!
          opacity-0
          animate-[fadeUp_0.6s_ease-out_forwards]
          [animation-delay:350ms]
        "
      >
        <p className="text-[#CFCFCF] text-2xl font-sans! font-medium">{Math.floor(ship)}/{Math.floor(ship2)}</p>
        <p className="text-[#9A9A9A] text-lg font-sans! font-medium">Entrega</p>
      </div>
    </div>

  </div>
</section>
  );
};