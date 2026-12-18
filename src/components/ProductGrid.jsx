import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, activeCategory, onAddToCart, onViewAll }) {
  return (
    <section id="products" className="products container" aria-labelledby="products-title">
      <div className="products__header">
        <div>
          <h2 id="products-title" className="products__title">Our Products</h2>
          <p className="products__subtitle">
            {activeCategory === "All"
              ? "Explore our range of top-quality products"
              : `Showing: ${activeCategory}`}
          </p>
        </div>
        <button type="button" className="btn btn--outline" onClick={onViewAll}>
          View All Products <ArrowRight size={16} />
        </button>
      </div>

      {products.length > 0 ? (
        <div className="products__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <div className="products__empty">
          <img src="/assets/states/empty-products.png" alt="" />
          <p>No products matched your search.</p>
          <button type="button" className="btn btn--primary" onClick={onViewAll}>Browse Products</button>
        </div>
      )}
    </section>
  );
}
