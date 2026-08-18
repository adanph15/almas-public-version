interface CategoryHeroProps {
  title: string;
  subtitle: string;
  image?: string;
}

const CategoryHero = ({
  title,
  subtitle,
  image,
}: CategoryHeroProps) => {
  const backgroundImage = "/hero.jpg";

  return (
    <section
      className="relative flex min-h-105 w-full flex-col items-center justify-end overflow-hidden border-b border-[#2A2A2A] bg-cover bg-center bg-no-repeat px-6 py-16"
      style={{
        backgroundImage: `url("${backgroundImage}")`,
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-semibold text-[#F5F5F5] underline decoration-1 decoration-[#E9C886] lg:text-5xl">
          {title}
        </h1>

        <p className="max-w-2xl text-base text-[#CFCFCF]">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default CategoryHero;