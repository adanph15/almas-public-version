import { Navigate, useParams } from "react-router-dom";

import { categoryData } from "@/data/categoryData";
import type { CategorySlug } from "@/types/Product";

import { CategoryPage } from "@/pages/Category/CategoryPage";

export const CategoryRoute = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) {
    return <Navigate to="/404" replace />;
  }

  const category = categoryData[slug as CategorySlug];

  if (!category) {
    return <Navigate to="/404" replace />;
  }

  return <CategoryPage category={category} />;
};