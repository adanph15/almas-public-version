import type { Product } from "@/types/Product";
import { Link } from "react-router-dom";
import "./ProductCard.css";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="product-card group">
      <Link
        to={`/producto/${product.slug}`}
        className="block"
        aria-label={`Ver ${product.name}`}
      >
        <div className="product-card-image-wrapper">
          <img
            src={product.images?.[0] ?? "/9.jpg"}
            alt={product.name}
            className="product-card-image"
            onError={(event) => {
              event.currentTarget.src = "/9.jpg";
            }}
          />

          <div className="product-card-overlay" />

          {!product.stock && (
            <div className="product-card-stock">
              No disponible
            </div>
          )}
        </div>

        <div className="product-card-content">
          <h3 className="product-card-title">
            {product.name}
          </h3>

          <p className="product-card-description">
            {product.description}
          </p>

          <div className="product-card-footer">
            <span className="product-card-price">
              {product.price}€
            </span>

            <span className="product-card-button">
              Ver producto
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;