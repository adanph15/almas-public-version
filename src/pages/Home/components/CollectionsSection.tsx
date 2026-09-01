import { useCategories } from "@/hooks/useTiendaWeb";
import { useInView } from "@/hooks/useInView";
import { PageLoader } from "@/layouts/MainLayout";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import type { CategoryWeb } from "@/facturascripts/types";

export const CollectionsSection = () => {
  const { categories, loading, error } = useCategories();
  
  if (loading) return <PageLoader />;
  if (error || !categories) return null;

  return (
    <section className="relative w-full border-b border-[#2A2A2A]  bg-[#171411] px-6 py-18 lg:px-8 lg:py-26 -mt-15">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center flex flex-col gap-4 items-center justify-center lg:mb-14">
          <span className="inline-flex rounded-full border border-[#E9C886]/35 bg-[#E9C886]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E9C886]">
            Detalle
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
            Colecciones pensadas para <span className="text-[#E9C886]"> el detalle</span>
          </h2>

          <p className="mx-auto mt-4 text-base leading-7 text-[#AFAFAF] sm:text-lg">
            Razones para elegir Almas Steps y confiar en una solución pensada para proyectos exigentes.
          </p>
        </div>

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
  category: CategoryWeb;
  index: number;
}) => {
  const { ref, isVisible } = useInView();
  const isAvailable = category.available;

  const cardContent = (
    <>
      <div className="relative aspect-4/3 overflow-hidden">
        {category.image ? (
          <img
            src={category.image}
            // alt={category.name}
            className={`
              absolute inset-0 h-full w-full object-cover
              ${isAvailable ? "transition-transform duration-300 ease-out group-hover:scale-105" : "grayscale"}
            `}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#242424] text-xs uppercase tracking-[0.12em] text-[#777777]">
            Sin imagen
          </div>
        )}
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
        ${isAvailable ? "transition-[transform,opacity] duration-300" : ""}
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
            duration-300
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