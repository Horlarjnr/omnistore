import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { formatNaira } from "../utils/formatNaira.js";
import { formatCategory } from "../utils/formatCategory.js";

export default function ProductCard({ product, onAddToCart }) {
  const { id, title, price, category, thumbnail, rating, reviews } = product;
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
      <Link to={`/product/${id}`} className="product-card__image">
        {thumbnail && <img src={thumbnail} alt={title} loading="lazy" />}
      </Link>
      <span className="product-card__category">{formatCategory(category)}</span>
      <h3 className="product-card__title">
        <Link to={`/product/${id}`}>{title}</Link>
      </h3>
      {rating !== undefined && (
        <p className="rating">
          <Star size={14} fill="currentColor" aria-hidden="true" />
          {rating.toFixed(1)}
          {reviews?.length > 0 && ` (${reviews.length})`}
        </p>
      )}
      <p className="product-card__price">{formatNaira(price)}</p>
      <button type="button" className="btn btn--dark product-card__button" onClick={() => onAddToCart(product)}>
        <ShoppingCart size={18} /> Add to Cart
      </button>
    </article>
  );
}
