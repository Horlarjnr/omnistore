import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { formatNaira } from "../utils/formatNaira.js";

export default function ProductCard({ product, onAddToCart }) {
  const { title, price, category, image } = product;
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <article className="product-card">
      <button
        type="button"
        className={`product-card__favourite ${isFavourite ? "product-card__favourite--active" : ""}`}
        aria-label={`Favourite ${title}`}
        aria-pressed={isFavourite}
        onClick={() => setIsFavourite((value) => !value)}
      >
        <Heart size={20} fill={isFavourite ? "currentColor" : "none"} />
      </button>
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
