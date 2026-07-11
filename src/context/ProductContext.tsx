import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useFetch } from "../hooks/useFetch";
import type { Product } from "@/types/Product";

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const { data, loading, error } = useFetch<Product[]>(
    "https://fakestoreapi.com/products"
  );

  

  return (
    <ProductContext.Provider
      value={{
        products: data || [],
        loading,
        error,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};


export const useProducts = () => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProducts debe usarse dentro de ProductProvider");
  }

  return context;
};