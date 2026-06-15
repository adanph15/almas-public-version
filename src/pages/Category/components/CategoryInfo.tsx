interface CategoryInfoProps {
    title: string;
    description: string;
    paragraphs: string[];
}

const CategoryInfo: React.FC<CategoryInfoProps> = ({ title, description, paragraphs }) => {
  return (
    <section className="w-full py-20 lg:pb-20 lg:pt-40 px-6">
        <div className="max-w-5xl  transform
        bg-[#1A1A1A] border-t border-[#2A2A2A]
            relative
                  shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]
                  hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9)]

                  transition-all duration-700 ease-out
        
        
         mx-auto p-10 rounded-xl flex flex-col gap-2 text-center">
            <h2 className="text-3xl font-sans! text-left font-semibold text-[#F5F5F5] underline underline-offset-4 decoration-[#E9C886] ">{title}</h2>
            <p className="text-[#CFCFCF] text-left text-lg leading-relaxed font-sans!">{description}</p>
            <ol className="flex flex-col gap-0">
                {paragraphs.map((text, index) => (
                    <li
                        key={index}
                        className="text-[#CFCFCF] text-left text-base leading-relaxed font-sans! before:inline-block before:w-2 before:h-2 before:rounded-full before:bg-[#E9C886] before:mr-2"
                        dangerouslySetInnerHTML={{ __html: text }}
                    />
                ))}
            </ol>
            <div
            className="hidden lg:flex lg:absolute -bottom-12 -right-6 size-80 z-10
            border border-[#2A2A2A] rounded-xl overflow-hidden
            shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]
            "
            >
                
                <img
                alt={""}
                className="w-full h-full object-cover"
                src={"/100.jpg"}
              />
                
            </div>        
        </div>
    </section>
  );
};

export default CategoryInfo;