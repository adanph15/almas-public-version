interface CategoryHeroProps {
  title: string;
  subtitle: string;
  image: string;
}

const CategoryHero: React.FC<CategoryHeroProps> = ({ title, subtitle, image }) => {
  return (
    <section className="w-full relative  border-b border-[#2A2A2A]"
    // style={{ backgroundImage: `url('/${image}')` }}
    style={{ backgroundImage: "url('/prueba.webp')" }}
    >
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/80" />
        <div className="max-w-7xl relative pt-32 sm:pt-48 lg:pt-64 flex h-full flex-col justify-end items-center z-10 mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl text-left lg:text-5xl font-semibold text-[#F5F5F5]">
            {title}
          </h1>

          <p className="text-lg text-left text-[#CFCFCF] max-w-2xl mx-auto pb-6">
            {subtitle}
          </p>
      </div>
    </section>
  );
};

export default CategoryHero;
