interface CategoryInfoProps {
    title: string;
    description: string;
    paragraphs: string[];
}

const CategoryInfo: React.FC<CategoryInfoProps> = ({ title, description, paragraphs }) => {
  return (
    <section className="w-full py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-6 text-center">
            <h2 className="text-3xl text-left font-semibold text-[#F5F5F5]">{title}</h2>
            <p className="text-[#CFCFCF] text-left text-sm leading-relaxed font-sans!">{description}</p>
            {paragraphs.map((text, index) => (
                <p
                    key={index}
                    className="text-[#CFCFCF] text-left text-sm leading-relaxed font-sans!"
                    dangerouslySetInnerHTML={{ __html: text }}
                />
            ))}
        </div>
    </section>
  );
};

export default CategoryInfo;