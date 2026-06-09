interface CategoryCTAProps {
  title: string;
}

const CategoryCTA: React.FC<CategoryCTAProps> = ({ title }) => {
  return (
    <section className="w-full bg-base py-20">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
        <h3 className="text-2xl text-[#F5F5F5] text-left font-semibold">
          {title}
        </h3>
      </div>
    </section>
  );
};

export default CategoryCTA;
