import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero({ onShopNow }) {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero__content">
        <span className="hero__badge">
          <Sparkles size={14} /> Shop Smarter
        </span>
        <h1 id="hero-title" className="hero__title">
          Discover Amazing Products at <span className="hero__brand">OmniStore</span>
        </h1>
        <p className="hero__text">Quality products. Better prices. A smarter way to shop.</p>
        <button type="button" className="btn btn--primary" onClick={onShopNow}>
          Shop Now <ArrowRight size={18} />
        </button>
      </div>
      <img
        className="hero__image"
        src="/assets/hero/shopping-cart.png"
        alt="Shopping cart filled with shopping bags"
      />
    </section>
  );
}
