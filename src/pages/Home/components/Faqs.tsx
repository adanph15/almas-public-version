import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

type Faq = {
  question: string;
  answer: string;
};

const faqsList: Faq[] = [
  {
    question: '¿Realizáis proyectos a medida?',
    answer:
      'Sí. En Canarias Parquets asesoramos desde la primera visita hasta la selección final del material para garantizar una solución adaptada a cada espacio, presupuesto y estilo.',
  },
  {
    question: '¿Disponéis de pavimentos para exteriores e interiores?',
    answer:
      'Sí. Contamos con propuestas tanto para espacios interiores como exteriores, incluyendo soluciones resistentes, decorativas y de alto tránsito.',
  },
  {
    question: '¿Podéis ayudar con la elección del material?',
    answer:
      'Por supuesto. Te orientamos según la zona, el uso del espacio, la estética que buscas y la durabilidad que requiere cada proyecto para que la decisión sea correcta.',
  },
  {
    question: '¿Ofrecéis asesoramiento previo a la compra?',
    answer:
      'Sí. Antes de comprar, revisamos acabados, tonos, compatibilidad con la obra y la opción más recomendable para cada ambiente y necesidad.',
  },
  {
    question: '¿Trabajáis con reformas y nuevas construcciones?',
    answer:
      'Sí, trabajamos en reformas, proyectos nuevos y soluciones para viviendas o locales. Podemos ayudarte a elegir la mejor propuesta según la obra y las exigencias del proyecto.',
  },
];

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative w-full px-6 py-16 lg:px-8" aria-labelledby="faq-title">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-[#2A2A2A] bg-[#111111]/90 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10 xl:p-12">
          <div className="flex flex-col justify-between rounded-[24px] border border-[#2A2A2A] bg-[radial-gradient(circle_at_top,_rgba(233,200,134,0.18),_transparent_50%)] p-6 sm:p-8">
            <div>
              <span className="inline-flex rounded-full border border-[#E9C886]/35 bg-[#E9C886]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9C886]">
                FAQ
              </span>

              <h2
                id="faq-title"
                className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-5xl"
              >
                Preguntas <span className="text-[#E9C886]">frecuentes</span>
              </h2>
            </div>

            <div className="mt-8 rounded-2xl border border-[#2A2A2A] bg-[#171717] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9C886]">
                Atención personalizada
              </p>
              <p className="mt-3 text-sm leading-7 text-[#CFCFCF] sm:text-base">
                Si no encuentras la respuesta que buscas, estamos a tu disposición para ayudarte a elegir el mejor material para tu proyecto.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {faqsList.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#E9C886]/40 bg-[#171717] shadow-[0_18px_40px_rgba(0,0,0,0.18)]'
                      : 'border-[#2A2A2A] bg-[#121212] hover:border-[#E9C886]/30 hover:bg-[#151515]'
                  }`}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium text-[#F5F5F5] sm:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#E9C886]/40 bg-[#E9C886]/10 text-[#E9C886]'
                          : 'border-[#2A2A2A] bg-[#191919] text-[#E9C886]'
                      }`}
                    >
                      <ChevronDownIcon className={`size-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#2A2A2A] px-5 pb-5 pt-4 sm:px-6">
                      <p className="text-sm leading-7 text-[#CFCFCF] sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
