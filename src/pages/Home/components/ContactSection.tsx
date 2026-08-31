import { motion } from "motion/react";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const ContactSection = () => {
  return (
    <motion.section
          // initial={{ opacity: 0, y: 40 }}
          // whileInView={{ opacity: 1, y: 0 }}
          // viewport={{ once: true, amount: 0.2 }}
          // transition={{
          //   duration: 0.7,
          //   ease: "easeOut",
          // }}
      id="contacto"
      aria-labelledby="contacto-title"
      className="relative w-full px-6 lg:px-8 flex items-center justify-center"
    >
      <div className="relative mx-auto w-full max-w-6xl min-w-0">
        <div
          className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#151515]"
        >
          {/* Decoración */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#E9C886]/10 blur-3xl" />

          <div className="relative grid min-w-0 lg:grid-cols-2">
            {/* Información */}
            <div className="min-w-0 p-8 sm:p-10 lg:p-14 flex flex-col gap-6 justify-center items-center">
              <span className="
                      text-sm
                      font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-[#E9C886]
              ">
                Hablemos
              </span>

              <h2
                id="contacto-title"
                className=" max-w-xl text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl"
              >
                ¿Tienes un proyecto en mente?
              </h2>

              <p className="max-w-xl text-base leading-7 text-[#AFAFAF] sm:text-lg">
                Estamos aquí para ayudarte a encontrar el pavimento,
                rodapié, perfil o solución decorativa que mejor se adapte
                a tu proyecto.
              </p>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#AFAFAF]">
                Ponte en contacto con nosotros y te asesoraremos
                personalmente.
              </p>

              <div className="flex flex-col gap-3 justify-center sm:flex-row">
                <a
                  href="tel:+34649225377"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E9C886] px-6 py-3 text-sm font-semibold text-[#0D0D0D] transition-all duration-300 hover:bg-[#F1D49D] hover:shadow-[0_10px_30px_-10px_rgba(233,200,134,0.4)]"
                >
                  <PhoneIcon className="size-5" />
                  Llamar ahora
                </a>

                <a
                  href="mailto:info@canariasparquets.com"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#3A3A3A] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-300 hover:border-[#E9C886] hover:text-[#E9C886]"
                >
                  <EnvelopeIcon className="size-5" />
                  Escribirnos
                </a>
              </div>
            </div>

            {/* Datos de contacto */}
            <div className="min-w-0 border-t border-[#2A2A2A] text-left bg-[#111111] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <h3 className="text-lg font-semibold text-[#F5F5F5]">
                Información de contacto
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-4">
                <a
                  href="tel:+34649225377"
                  className="group flex items-start gap-4"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#191919] transition-colors group-hover:border-[#E9C886]/50">
                    <PhoneIcon className="size-5 text-[#E9C886]" />
                  </div>

                  <div>
                    <p className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-[#E9C886]
                    ">
                      Teléfono
                    </p>

                    <p className="mt-1 text-base text-[#F5F5F5] transition-colors group-hover:text-[#E9C886]">
                      +34 649 22 53 77
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@canariasparquets.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#191919] transition-colors group-hover:border-[#E9C886]/50">
                    <EnvelopeIcon className="size-5 text-[#E9C886]" />
                  </div>

                  <div>
                    <p className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-[#E9C886]
                    ">
                      Email
                    </p>

                    <p className="mt-1 text-base text-[#F5F5F5] transition-colors group-hover:text-[#E9C886]">
                      info@canariasparquets.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#191919]">
                    <MapPinIcon className="size-5 text-[#E9C886]" />
                  </div>

                  <div>
                    <p className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-[#E9C886]
                    ">
                      Ubicación
                    </p>

                    <p className="mt-1 wrap-break-word text-base text-[#F5F5F5]">
                      Polígono Industrial, Calle Albert Einstein, Ctra. de los Tarahales, 42, 35013 Las Palmas de Gran Canaria, Las Palmas
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-[#2A2A2A] pt-6">
                <p className="text-sm leading-6 text-center text-[#777]">
                  ¿Buscas asesoramiento para una obra, reforma o proyecto
                  de interiorismo? Estaremos encantados de ayudarte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;