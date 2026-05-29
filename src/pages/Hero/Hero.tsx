import { CollectionsSection } from './components/CollectionsSection';
import { SocialProof } from './components/SocialProof';
import { WhyChooseUs } from './components/WhyChooseUs';

const Hero = () => {
  return (
    <>
      <section className="w-full bg-[#0D0D0D]">
      <div className="mx-auto max-w-7xl px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6">
          <h1 className="text-4xl text-left lg:text-5xl font-semibold text-[#CFCFCF] leading-tight">
            Materiales que {" "}
            <span className="font-serif underline decoration-[#E9C886]">transforman </span>
            <br /> 
            espacios con {" "}
            <span className="font-serif underline decoration-[#E9C886]">elegancia </span>
          </h1>

          <p className="text-lg text-left text-[#9A9A9A] max-w-md">
            Pavimentos, paneles y jardines verticales seleccionados para proyectos modernos y exclusivos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-3 bg-neutral-900 text-white rounded-md text-sm font-medium hover:bg-neutral-800 transition">
              Ver pavimentos
            </button>

            <button className="px-8 py-3 border bg-[#F1D9BD] border-neutral-300 text-neutral-800 rounded-md text-sm font-medium hover:border-neutral-400 transition">
              Colecciones de diseño
            </button>
          </div>
        </div>

        <div>
          <img
            src="/hero.jpg"
            alt="Ambiente premium con pavimento y panel decorativo"
            className="w-full h-105 border border-[#2A2A2A] text-white object-cover rounded-xl shadow-sm"
          />
        </div>
      </div>
     </section>
     <CollectionsSection />
     <WhyChooseUs />
     <SocialProof />
    </>
  );
};

export default Hero;