import type { Product } from "@/types/Product";
import "./ProductList.css";
import ProductCard from "./ProductCard/ProductCard";

type ProductListProps = {
  products: Product[];
}

const ProductList = ({ products }: ProductListProps) => {
  return (
    <section className="product-list ">
      <div className="product-list-container">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
