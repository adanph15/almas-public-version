import ErrorPage from "../ErrorPage/ErrorPage";
import { useParams } from "react-router-dom";
import ProductList from "./components/ProductList/ProductList";
import { useCategoryWithProducts } from "@/hooks/supabase/useCategoryWithProducts";

const CategorySkeleton = () => (
  <main className="animate-pulse">
    <section className="flex min-h-105 w-full flex-col items-center justify-end gap-4 bg-[#171717] px-6 py-16">
      <div className="h-12 w-72 rounded bg-white/10" />
      <div className="h-5 w-full max-w-2xl rounded bg-white/10" />
    </section>

    <section className="w-full py-10">
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:grid-cols-3 lg:max-w-7xl lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-xl border border-white/5 bg-[#111111]">
            <div className="aspect-square bg-white/10" />
            <div className="flex flex-col gap-3 p-4">
              <div className="h-6 w-3/4 rounded bg-white/10" />
              <div className="h-10 rounded bg-white/10" />
              <div className="h-6 w-1/3 rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </section>
  </main>
);

export const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) {
    return <ErrorPage />;
  }

  const { category, loading, error } = useCategoryWithProducts(slug);

  if (loading) return <CategorySkeleton />;

  if (error) return <ErrorPage />

  if (category === null) return <ErrorPage />

  return (
    <main>
      <section
        className="relative flex min-h-105 w-full flex-col items-center justify-end overflow-hidden border-b border-[#2A2A2A] bg-cover bg-center bg-no-repeat px-6 py-16"
        style={{
          backgroundImage: `url("${category.image}")`,
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex flex-col items-center justify-end gap-3 text-center">
          <h1 className="text-4xl font-semibold text-[#F5F5F5] underline decoration-1 decoration-[#E9C886] lg:text-5xl">
            {category.name}
          </h1>

          <p className="max-w-2xl text-base text-[#CFCFCF] bg-black/35 p-2 rounded-xl">
            {category.description}
          </p>
        </div>
      </section>

      <ProductList  products={category.products}/>
    </main>
  );
};

