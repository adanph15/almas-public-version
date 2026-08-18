import type { CategoryContent } from "@/data/categoryData";
import CategoryHero from "./components/CategoryHero";
import ProductList from "./components/ProductList/ProductList";

interface CategoryPageProps {
  category: CategoryContent;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
}) => {
  return (
    <main>
      <CategoryHero
        title={category.heroTitle}
        subtitle={category.heroSubtitle}
        image={category.heroImage}
      />

      <ProductList
        products={category.products}
      />
    </main>
  );
};