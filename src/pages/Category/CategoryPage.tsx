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

