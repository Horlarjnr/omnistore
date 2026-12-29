import { ArrowRight, Search, X } from "lucide-react";
import ProductCard from "./ProductCard.jsx";
import { formatCategory } from "../utils/formatCategory.js";

export default function ProductGrid({
  products,
  search,
  categories,
  activeCategory,
  onCategoryChange,
  onClearSearch,
  onAddToCart,
  onViewAll,
}) {
  const searchTerm = search.trim();

  return (
    <section id="products" className="products container" aria-labelledby="products-title">
      <div className="products__header">
        <div>
          <h2 id="products-title" className="products__title">Our Products</h2>
          <p className="products__subtitle">
            {activeCategory === "All"
              ? "Explore our range of top-quality products"
              : `Showing: ${formatCategory(activeCategory)}`}
          </p>
        </div>
        {searchTerm && (
          <div className="search-indicator">
            <Search size={18} aria-hidden="true" />
            <span role="status">
              {products.length} {products.length === 1 ? "result" : "results"} for "{searchTerm}"
            </span>
            <button type="button" className="icon-button" aria-label="Clear search" onClick={onClearSearch}>
              <X size={16} />
            </button>
          </div>
        )}

        <button type="button" className="btn btn--outline" onClick={onViewAll}>
          View All Products <ArrowRight size={16} />
        </button>
      </div>

      <div className="filters" role="group" aria-label="Filter by category">
        {[{ slug: "All", name: "All" }, ...categories].map(({ slug, name }) => (
          <button
            key={slug}
            type="button"
            className={slug === activeCategory ? "filters__button filters__button--active" : "filters__button"}
            aria-pressed={slug === activeCategory}
            onClick={() => onCategoryChange(slug)}
          >
            {name}
          </button>
        ))}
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
          <h3>No products found</h3>
          <p>Try searching with another product name.</p>
          <button type="button" className="btn btn--primary" onClick={onClearSearch}>Clear Search</button>
        </div>
      )}
    </section>
  );
}
