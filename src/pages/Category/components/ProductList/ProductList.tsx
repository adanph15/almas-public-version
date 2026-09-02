import "./ProductList.css";
import ProductCard from "./ProductCard/ProductCard";
import type { ProductWeb } from "@/facturascripts/types";
import { useTagsByProduct } from "@/hooks/useTiendaWeb";

type ProductListProps = {
  products: ProductWeb[];
}

const ProductList = ({ products }: ProductListProps) => {
  const { tagsByProduct } = useTagsByProduct();

  return (
    <section className="product-list ">
      <div className="product-list-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            tags={tagsByProduct.get(product.id) ?? []}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
