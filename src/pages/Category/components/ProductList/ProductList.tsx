import "./ProductList.css";
import ProductCard from "./ProductCard/ProductCard";
import type { ProductWeb } from "@/facturascripts/types";

type ProductListProps = {
  products: ProductWeb[];
}

const ProductList = ({ products }: ProductListProps) => {
  return (
    <section className="product-list ">
      <div className="product-list-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
