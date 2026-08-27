import { useCategories } from "@/hooks/supabase/useCategories";
import { useImagesLoaded } from "@/hooks/useImagesLoaded";
import { useInView } from "@/hooks/useInView";
import { PageLoader } from "@/layouts/MainLayout";
import type { Category } from "@/types/Category";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export const CollectionsSection = () => {
  const { categories, loading, error } = useCategories();
  const imagesLoaded = useImagesLoaded(
    categories?.map((category) => category.image) ?? [],
    !loading && !!categories,
  );
  
  if (loading || !imagesLoaded) return <PageLoader />;
  if (error || !categories) return null;

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-left text-2xl font-medium text-[#EDEDED] lg:text-4xl">
          Colecciones pensadas para el detalle
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const CategoryCard = ({
  category,
  index,
}: {
  category: Category;
  index: number;
}) => {
  const { ref, isVisible } = useInView();
  const isAvailable = category.available;

  const cardContent = (
    <>
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className={`
            absolute inset-0 h-full w-full object-cover
            ${isAvailable ? "transition-transform duration-500 ease-out group-hover:scale-105" : "grayscale"}
          `}
        />
      </div>

      <div className="flex min-h-36 flex-col p-5 text-left">
        <p className={`text-lg font-medium ${isAvailable ? "text-[#F5F5F5]" : "text-[#8A8A8A]"}`}>
          {category.name}
        </p>

        <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#777777]">
          {category.description}
        </p>

        <span className={`mt-auto flex items-center gap-2 pt-5 text-xs font-medium uppercase tracking-[0.12em] ${isAvailable ? "text-[#E9C886]" : "text-[#777777]"}`}>
          {isAvailable ? "Ver colección" : "Próximamente"}
          {isAvailable && (
            <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </span>
      </div>
    </>
  );

  return (
    <div
      ref={ref}
      className={`
        ${isAvailable ? "transition-[transform,opacity] duration-500" : ""}
        ${isAvailable && isVisible ? "translate-y-0 opacity-100" : ""}
      `}
      style={{
        transitionDelay: isAvailable ? `${index * 120}ms` : undefined,
      }}
    >
      {isAvailable ? (
        <Link
          to={`/coleccion/${category.slug}`}
          className="
            group block overflow-hidden rounded-lg
            border border-[#2A2A2A]
            bg-[#171717]
            shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]
            transition-[transform,box-shadow,border-color]
            duration-500
            hover:-translate-y-1
            hover:border-[#E9C886]/60
            hover:shadow-[0_16px_32px_-14px_rgba(0,0,0,0.95)]
          "
        >
          {cardContent}
        </Link>
      ) : (
        <div className="block overflow-hidden rounded-lg border border-[#3A3A3A] bg-[#242424] grayscale">
          {cardContent}
        </div>
      )}
    </div>
  );
};