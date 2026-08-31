import { useInView } from "@/hooks/useInView";

type Benefit  = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const benefits: Benefit[] = [
  {
    title: "Calidad certificada",
    description:
      "Materiales seleccionados con estándares europeos para garantizar durabilidad y estabilidad.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 640 640" fill="#0D0D0D">
            <path d="M341.9 38.1C328.5 29.9 311.6 29.9 298.2 38.1C273.8 53 258.7 57 230.1 56.4C214.4 56 199.8 64.5 192.2 78.3C178.5 103.4 167.4 114.5 142.3 128.2C128.5 135.7 120.1 150.4 120.4 166.1C121.1 194.7 117 209.8 102.1 234.2C93.9 247.6 93.9 264.5 102.1 277.9C117 302.3 121 317.4 120.4 346C120 361.7 128.5 376.3 142.3 383.9C164.4 396 175.6 406 187.4 425.4L138.7 522.5C132.8 534.4 137.6 548.8 149.4 554.7L235.4 597.7C246.9 603.4 260.9 599.1 267.1 587.9L319.9 492.8L372.7 587.9C378.9 599.1 392.9 603.5 404.4 597.7L490.4 554.7C502.3 548.8 507.1 534.4 501.1 522.5L452.5 425.3C464.2 405.9 475.5 395.9 497.6 383.8C511.4 376.3 519.8 361.6 519.5 345.9C518.8 317.3 522.9 302.2 537.8 277.8C546 264.4 546 247.5 537.8 234.1C522.9 209.7 518.9 194.6 519.5 166C519.9 150.3 511.4 135.7 497.6 128.1C472.5 114.4 461.4 103.3 447.7 78.2C440.2 64.4 425.5 56 409.8 56.3C381.2 57 366.1 52.9 341.7 38zM320 160C373 160 416 203 416 256C416 309 373 352 320 352C267 352 224 309 224 256C224 203 267 160 320 160z"/>
        </svg>
    ),
  },
  {
    title: "Asesoramiento experto",
    description:
      "Acompañamiento profesional para ayudarte a elegir el material perfecto para tu proyecto.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 640 640" fill="#0D0D0D">
            <path d="M320 312C253.7 312 200 258.3 200 192C200 125.7 253.7 72 320 72C386.3 72 440 125.7 440 192C440 258.3 386.3 312 320 312zM289.5 368L350.5 368C360.2 368 368 375.8 368 385.5C368 389.7 366.5 393.7 363.8 396.9L336.4 428.9L367.4 544L368 544L402.6 405.5C404.8 396.8 413.7 391.5 422.1 394.7C484 418.3 528 478.3 528 548.5C528 563.6 515.7 575.9 500.6 575.9L139.4 576C124.3 576 112 563.7 112 548.6C112 478.4 156 418.4 217.9 394.8C226.3 391.6 235.2 396.9 237.4 405.6L272 544.1L272.6 544.1L303.6 429L276.2 397C273.5 393.8 272 389.8 272 385.6C272 375.9 279.8 368.1 289.5 368.1z"/>
        </svg>
    ),
  },
  {
    title: "Instalación sencilla",
    description:
      "Productos diseñados para una instalación rápida, limpia y sin complicaciones.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 640 640" fill="#0D0D0D">
            <path d="M246.9 82.3L271 67.8C292.6 54.8 317.3 48 342.5 48C379.3 48 414.7 62.6 440.7 88.7L504.6 152.6C519.6 167.6 528 188 528 209.2L528 240.1L547.7 259.8C563.3 244.2 588.6 244.2 604.3 259.8C620 275.4 619.9 300.7 604.3 316.4L540.3 380.4C524.7 396 499.4 396 483.7 380.4C468 364.8 468.1 339.5 483.7 323.8L464 304L433.1 304C411.9 304 391.5 295.6 376.5 280.6L327.4 231.5C312.4 216.5 304 196.1 304 174.9L304 162.2C304 151 298.1 140.5 288.5 134.8L246.9 109.8C236.5 103.6 236.5 88.6 246.9 82.4zM50.7 466.7L272.8 244.6L363.3 335.1L141.2 557.2C116.2 582.2 75.7 582.2 50.7 557.2C25.7 532.2 25.7 491.7 50.7 466.7z"/>
        </svg>
    ),
  },
  {
    title: "Envío rápido y seguro",
    description:
      "Logística optimizada para entregas ágiles y embalaje reforzado.",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 640 640" fill="#0D0D0D">
            <path d="M64 160C64 124.7 92.7 96 128 96L416 96C451.3 96 480 124.7 480 160L480 192L530.7 192C547.7 192 564 198.7 576 210.7L621.3 256C633.3 268 640 284.3 640 301.3L640 448C640 483.3 611.3 512 576 512L572.7 512C562.3 548.9 528.3 576 488 576C447.7 576 413.8 548.9 403.3 512L300.7 512C290.3 548.9 256.3 576 216 576C175.7 576 141.8 548.9 131.3 512L128 512C92.7 512 64 483.3 64 448L64 400L24 400C10.7 400 0 389.3 0 376C0 362.7 10.7 352 24 352L136 352C149.3 352 160 341.3 160 328C160 314.7 149.3 304 136 304L24 304C10.7 304 0 293.3 0 280C0 266.7 10.7 256 24 256L200 256C213.3 256 224 245.3 224 232C224 218.7 213.3 208 200 208L24 208C10.7 208 0 197.3 0 184C0 170.7 10.7 160 24 160L64 160zM576 352L576 301.3L530.7 256L480 256L480 352L576 352zM256 488C256 465.9 238.1 448 216 448C193.9 448 176 465.9 176 488C176 510.1 193.9 528 216 528C238.1 528 256 510.1 256 488zM488 528C510.1 528 528 510.1 528 488C528 465.9 510.1 448 488 448C465.9 448 448 465.9 448 488C448 510.1 465.9 528 488 528z"/>
        </svg>
    ),
  },
];

export const WhyChooseUs = () => {
  const { ref, isVisible } = useInView();
  
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 text-center flex flex-col gap-4 items-center justify-center lg:mb-14">
          <span className="inline-flex rounded-full border border-[#E9C886]/35 bg-[#E9C886]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9C886]">
            Diferencia
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            La diferencia está <span className="text-[#E9C886]">en el detalle</span>
          </h2>

          <p className="mx-auto mt-4 text-base leading-7 text-[#AFAFAF] sm:text-lg">
            Razones para elegir Almas Steps y confiar en una solución pensada para proyectos exigentes.
          </p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-10 lg:gap-10 items-center mt-10 lg:h-126">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:h-126">
            {benefits.map((item) => (
              <div
                ref={ref}
                key={item.title}
                className={`

                  bg-[#111111] border border-[#2A2A2A] rounded-3xl p-6 
                  flex flex-col items-center text-center gap-4
                  shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6),0_4px_6px_-4px_rgba(255,255,255,0.05)]
                  transition-all duration-300 hover:-translate-y-1 hover:border-[#E9C886]/40 hover:shadow-[0_25px_50px_rgba(0,0,0,0.32)]

                  ${isVisible 
                    // ? "opacity-100 translate-y-0" 
                    // : "opacity-0 translate-y-8"
                  }
                `}
              >
                <div className="mb-5 flex p-2 lg:p-3 items-center justify-center rounded-2xl border border-[#E9C886]/25 bg-[#E9C886]/10 text-[#E9C886]">
                  <span className="flex items-center justify-center [&_svg]:h-9 [&_svg]:w-9 [&_svg]:fill-[#E9C886]">
                    {item.icon}
                  </span>
                </div>

                <p className="lg:text-lg text-base font-semibold text-[#F5F5F5] mb-2">
                  {item.title}
                </p>

                <p className="lg:text-base text-sm text-[#AFAFAF]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <video
            autoPlay
            muted
            loop
            controls
            className={`
                  border-2 border-[#2A2A2A] rounded-xl
                  shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6),0_4px_6px_-4px_rgba(255,255,255,0.05)]
                  transition-all duration-300
                  lg:h-126 
                  ${isVisible 
                    // ? "opacity-100 translate-y-0" 
                    // : "opacity-0 translate-y-10"
                  }
                `}
                // style={{
                //   transitionDelay: `${5 * 100}ms`,
                // }}
          >
            <source src="/videoplayback.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
};

