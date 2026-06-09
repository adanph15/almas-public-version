import { Suspense, lazy } from "react";
import { categoryData } from "../../data/categoryData";

const CategoryHero = lazy(() => import("./components/CategoryHero"));
const CategoryGrid = lazy(() => import("./components/CategoryGrid"));
const CategoryInfo = lazy(() => import("./components/CategoryInfo"));
const CategoryCTA = lazy(() => import("./components/CategoryCTA"));

interface CategoryPageProps {
  category: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ category }) => {
  const data = categoryData[category];

  if (!data) return <h1>Categoría no encontrada</h1>;

  return (
    <Suspense fallback={<CategorySkeleton />}>
        <CategoryHero
            title={data.heroTitle}
            subtitle={data.heroSubtitle}
            image={data.heroImage}
        />
        <CategoryGrid products={data.products} />
        <CategoryInfo
            title={data.infoTitle}
            description={data.infoDescription}
            paragraphs={data.infoParagraphs}
        />
        <CategoryCTA title={data.ctaTitle} />
    </Suspense>
  );
};


const CategorySkeleton: React.FC = () => {
  return (
    <div className="skeleton">
      <div className="w-full relative border-b border-[#2A2A2A] pt-32 sm:pt-48 lg:pt-64"/>
      <div className="skeleton-grid"></div>
      <div className="skeleton-info"></div>
      <div className="skeleton-cta"></div>
    </div>
  );
};


