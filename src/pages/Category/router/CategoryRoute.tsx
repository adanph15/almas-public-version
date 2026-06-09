import { useParams } from "react-router-dom";
import { CategoryPage } from "@/pages/Category/CategoryPage";

export const CategoryRoute: React.FC = () => {
  const { category } = useParams<{ category: string }>();

  if (!category) return null;

  return <CategoryPage category={category} />;
};
