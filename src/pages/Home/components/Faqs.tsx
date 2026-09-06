import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

type Faq = {
  question: string;
  answer: string;
};

const faqsList: Faq[] = [
  {
    question: '¿Se raya con facilidad el pavimento?',
    answer:
      'No. Nuestros pavimentos están diseñados para ofrecer una alta resistencia al desgaste gracias a su capa de uso de 0,7 mm y a una capa inferior de 0,5 mm, proporcionando una solución duradera y adecuada para el uso diario.',
  },

  {
    question: '¿El pavimento es resistente a la orina y a los animales?',
    answer:
      'Sí. El pavimento ofrece una buena resistencia frente a la orina de animales. Siempre recomendamos limpiar cualquier derrame lo antes posible para evitar que los ácidos permanezcan sobre la superficie y puedan afectar al acabado con el tiempo.',
  },

  {
    question: '¿Se notan las juntas del pavimento?',
    answer:
      'Prácticamente no. Trabajamos con un sistema de microbiselado muy discreto que hace que las juntas sean prácticamente imperceptibles, reduciendo tanto el impacto visual como la acumulación de suciedad.',
  },

  {
    question: '¿Los paneles son resistentes al agua?',
    answer:
      'Sí. Los paneles son resistentes al agua y resultan especialmente adecuados para zonas húmedas. Además, al minimizar las juntas visibles, se reduce la posibilidad de acumulación de humedad y suciedad entre ellas.',
  },

  {
    question: '¿Cómo quedan las esquinas de los paneles?',
    answer:
      'Las esquinas se resuelven de forma continua y limpia, sin saltos ni perfiles visibles. El resultado es un acabado uniforme que aporta una estética más cuidada y contemporánea.',
  },

  {
    question: '¿Es mejor elegir el rodapié blanco o del color del suelo?',
    answer:
      'Depende del estilo que quieras conseguir. Para una estética más clásica y coordinada, recomendamos un rodapié del mismo tono o similar al pavimento. Si buscas un resultado más moderno y elegante, el rodapié blanco es una excelente opción, especialmente en formatos más altos de 12 o 15 cm.',
  },
];

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative w-full flex items-center justify-center px-6 lg:px-8" aria-labelledby="faq-title">
        <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-8 p-6 sm:p-8 lg:p-10 xl:p-12">
          <div className="w-full flex flex-col justify-between rounded-3xl border bg-[#0D0D0D] border-[#2A2A2A] bg-[radial-gradient(circle_at_top,rgba(233,200,134,0.18),transparent_50%)] p-6 sm:p-8">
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

          <div className="space-y-4 w-full">
            {faqsList.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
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
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? 'border-[#E9C886]/40 bg-[#E9C886]/10 text-[#E9C886]'
                          : 'border-[#2A2A2A] bg-[#191919] text-[#E9C886]'
                      }`}
                    >
                      <ChevronDownIcon className={`size-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#2A2A2A] px-5 pb-5 pt-4 sm:px-6">
                      <p className="text-sm leading-7 text-[#CFCFCF] sm:text-base text-left">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
    </section>
  );
};

export default Faqs;
