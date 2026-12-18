import { ShoppingCart } from "lucide-react";

const formatNaira = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export default function ProductCard({ product, onAddToCart }) {
  const { title, price, category, image } = product;

  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <span className="product-card__category">{category}</span>
      <h3 className="product-card__title">{title}</h3>
      <p className="product-card__price">{formatNaira(price)}</p>
      <button type="button" className="btn btn--dark product-card__button" onClick={() => onAddToCart(product)}>
        <ShoppingCart size={18} /> Add to Cart
      </button>
    </article>
  );
}
