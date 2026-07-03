interface CategoryHeroProps {
  title: string;
  subtitle: string;
  image: string;
}

const CategoryHero: React.FC<CategoryHeroProps> = ({ title, subtitle, image }) => {
  return (
    <section className="w-full py-10 relative border-b flex h-full flex-col gap-2 justify-end items-center border-[#2A2A2A]">
      <h1 className="text-4xl text-center lg:text-5xl font-semibold text-[#F5F5F5] decoration-1 underline decoration-[#E9C886]">
        {title}
      </h1>
      <p className="text-base text-center font-sans! text-[#CFCFCF] max-w-2xl mx-auto ">
        {subtitle}
      </p>
    </section>
  );
};

export default CategoryHero;
