export const PavimentosHero = () => {
  return (
    <section className="w-full relative bg-base py-24 border-b border-[#2A2A2A]"
    style={{ backgroundImage: "url('/prueba.webp')" }}>
      <div className="absolute inset-0 bg-black/65" />
      <div className="max-w-7xl relative z-10 mx-auto px-6 text-center space-y-6">
        <h1 className="text-4xl text-left lg:text-5xl font-semibold text-[#F5F5F5]">
          Pavimentos premium para proyectos modernos
        </h1>

        <p className="text-lg text-left text-[#CFCFCF] max-w-2xl mx-auto">
          Colecciones seleccionadas por su durabilidad, diseño y facilidad de instalación.
        </p>
      </div>
    </section>
  );
};
