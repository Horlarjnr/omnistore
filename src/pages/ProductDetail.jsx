import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { formatNaira } from "../utils/formatNaira.js";
import { formatCategory } from "../utils/formatCategory.js";

const tabs = ["Description", "Specifications", "Reviews"];

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [retryCount, setRetryCount] = useState(0);

  // The key resets all page state (product, quantity, image) when the id changes.
  return (
    <ProductView
      key={`${id}-${retryCount}`}
      id={id}
      onAddToCart={onAddToCart}
      onRetry={() => setRetryCount((count) => count + 1)}
    />
  );
}

function ProductView({ id, onAddToCart, onRetry }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [brokenImages, setBrokenImages] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const response = await fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });
        if (response.status === 404) {
          setError("We couldn't find that product.");
          return;
        }
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        setProduct(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError("We couldn't load this product. Please try again.");
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (error) {
    return (
      <ErrorState message={error} onRetry={onRetry}>
        <Link to="/" className="btn btn--outline">Go Back Home</Link>
      </ErrorState>
    );
  }

  if (!product) {
    return <Loading title="Loading product..." message="Please wait while we fetch the product details." />;
  }

  const {
    title, category, rating, price, discountPercentage, description, stock, thumbnail, reviews = [],
  } = product;

  const allImages = product.images?.length ? product.images : [thumbnail].filter(Boolean);
  const images = allImages.filter((image) => !brokenImages.includes(image));
  const mainImage = images.includes(selectedImage) ? selectedImage : images[0];

  const hasDiscount = discountPercentage > 0 && discountPercentage < 100;
  const originalPrice = hasDiscount ? price / (1 - discountPercentage / 100) : null;
  const outOfStock = stock === 0;
  const maxQuantity = stock ?? Infinity;

  const specifications = [
    ["Brand", product.brand],
    ["SKU", product.sku],
    ["Weight", product.weight],
    [
      "Dimensions",
      product.dimensions &&
        `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`,
    ],
    ["Warranty", product.warrantyInformation],
    ["Availability", product.availabilityStatus],
  ].filter(([, value]) => value !== undefined && value !== "");

  const services = [
    [Truck, "Delivery", product.shippingInformation],
    [RotateCcw, "Returns", product.returnPolicy],
    [ShieldCheck, "Warranty", product.warrantyInformation],
  ].filter(([, , text]) => text);

  return (
    <div className="detail container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span>{formatCategory(category)}</span>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>

      <div className="detail__top">
        <div className="gallery">
          <div className="gallery__thumbs">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={image === mainImage ? "gallery__thumb gallery__thumb--active" : "gallery__thumb"}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={image === mainImage}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt=""
                  onError={() => setBrokenImages((current) => [...current, image])}
                />
              </button>
            ))}
          </div>
          <div className="gallery__main">
            {mainImage ? (
              <img
                src={mainImage}
                alt={title}
                onError={() => setBrokenImages((current) => [...current, mainImage])}
              />
            ) : (
              <p>No image available</p>
            )}
          </div>
        </div>

        <div className="detail__info">
          <span className="product-card__category">{formatCategory(category)}</span>
          <h1>{title}</h1>

          {rating !== undefined && (
            <p className="rating">
              <Star size={18} fill="currentColor" aria-hidden="true" />
              {rating.toFixed(1)}
              {reviews.length > 0 && ` (${reviews.length} ${reviews.length === 1 ? "review" : "reviews"})`}
            </p>
          )}

          <p className="detail__price">
            <strong>{formatNaira(price)}</strong>
            {hasDiscount && (
              <>
                <s>{formatNaira(originalPrice)}</s>
                <span className="detail__discount">{Math.round(discountPercentage)}% OFF</span>
              </>
            )}
          </p>

          <p>{description}</p>
          {stock !== undefined && (
            <p className="detail__stock">{outOfStock ? "Out of stock" : `${stock} in stock`}</p>
          )}

          <div className="detail__quantity">
            <span>Quantity:</span>
            <div className="cart-item__quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= maxQuantity}
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--dark detail__add"
            disabled={outOfStock}
            onClick={() => onAddToCart(product, quantity)}
          >
            <ShoppingCart size={20} /> Add to Cart
          </button>

          <ul className="detail__services">
            {services.map(([Icon, label, text]) => (
              <li key={label}>
                <Icon size={20} aria-hidden="true" />
                <strong>{label}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={tab === activeTab ? "tabs__button tabs__button--active" : "tabs__button"}
            aria-pressed={tab === activeTab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tabs__panel">
        {activeTab === "Description" && <p>{description || "No description available."}</p>}

        {activeTab === "Specifications" &&
          (specifications.length > 0 ? (
            <dl className="specs">
              {specifications.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>No specifications available.</p>
          ))}

        {activeTab === "Reviews" &&
          (reviews.length > 0 ? (
            <ul className="reviews">
              {reviews.map((review, index) => (
                <li key={index}>
                  <strong>{review.reviewerName}</strong>
                  <span className="rating">
                    <Star size={14} fill="currentColor" aria-hidden="true" /> {review.rating}
                  </span>
                  <p>{review.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No reviews yet.</p>
          ))}
      </div>
    </div>
  );
}
