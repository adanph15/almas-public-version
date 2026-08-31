import ErrorPage from "../ErrorPage/ErrorPage";
import { useParams } from "react-router-dom";
import ProductList from "./components/ProductList/ProductList";
import { useCategoryWithProducts } from "@/hooks/supabase/useCategoryWithProducts";
import { useImagesLoaded } from "@/hooks/useImagesLoaded";
import { PageLoader } from "@/layouts/MainLayout";

export const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) {
    return <ErrorPage />;
  }

  const { category, loading, error } = useCategoryWithProducts(slug);
  const imageSources = category
    ? [category.image, ...category.products.map((product) => product.image ?? "/2.jpg"),]
    : [];
    
  const imagesLoaded = useImagesLoaded(imageSources, !loading && !!category);

  if (loading || !imagesLoaded) return <PageLoader />;

  if (error) return <ErrorPage />

  if (category === null) return <ErrorPage />

  return (
    <main className="bg-[#0D0D0D]">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0D0D0D]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-75 "
          style={{
            backgroundImage: `url("${category.image}")`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(233,200,134,0.17),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.7)_42%,rgba(10,10,10,0.86)_100%)]" />

        <div className="relative flex items-center justify-center mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl flex flex-col gap-4">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#E9C886]">
              Colección
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              {category.name}
            </h1>
            <p className="mt-10 max-w-2xl text-base leading-7 text-[#D8D8D8] sm:text-lg">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      <ProductList products={category.products} />
    </main>
  );
};

