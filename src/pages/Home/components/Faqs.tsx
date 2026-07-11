type Faqs = {
  title: string;
  description: string;
};

const Faqs = () => {
  const faqsList: Faqs[] = [
    {
      title: '¿Contratamos personal?',
      description: 'Atraves de instagram :).',
    },
    {
      title: '¿Qué perfiles buscamos?',
      description:
        'Gente que no aporte a la empresa y sobre todo no tenga conocimientos en tecnologías modernas, incluyendo whatsap.',
    },
    {
      title: '¿Tiene alguna duda?',
      description:
        'Hable con nuestra experta Marina, siempre disponible incluso en horario no laboral',
    },
    {
      title: '¿Hay guías de instalación?',
      description:
        'Hable con nuestra experta Marina, siempre disponible incluso en horario no laboral',
    },
    {
      title: '¿Nuestros productos posen garantía y certificaciónes?',
      description:
        'Hable con nuestra experta Marina, siempre disponible incluso en horario no laboral',
    },
  ];

  return (
    <div className="colecctions flex h-full w-full flex-col items-start gap-10 border-b-8 border-white p-6 text-stone-900 transition-colors duration-300 dark:text-white lg:flex-row lg:p-16">
      <div className="lg:h-full w-full lg:w-auto">
        <h2 className="text-7xl font-extrabold font-serif text-center! lg:text-left">
          Preguntas <br /> frecuentes
        </h2>
        <div className="hidden lg:flex h-full w-2 bg-white rounded-b-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
        {faqsList.map((faq) => (
          <div className="relative flex flex-col justify-between p-8 gap-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)]  hover:shadow-xl hover:-translate-y-1 transition-all ease-in-out duration-500 ">
            <p className="text-xl font-serif text-[#e3be97] font-semibold lg:text-white group-hover:text-[#e3be97] transition-colors duration-500">
              {faq.title}
            </p>
            <p className="text-base mt-2 line-clamp-4">{faq.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs;
