import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import { products } from "./data/products.js";
import "./App.css";

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const handleAddToCart = () => setCartCount((count) => count + 1);

  // Show the whole catalogue again (clears search + category filter).
  const handleViewAll = () => {
    setSearchQuery("");
    setActiveCategory("All");
    scrollToProducts();
  };

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setSearchQuery("");
    scrollToProducts();
  };

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <Header
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onShop={handleViewAll}
        onSelectCategory={handleSelectCategory}
      />
      <main>
        <Hero onShopNow={scrollToProducts} />
        <ProductGrid
          products={visibleProducts}
          activeCategory={activeCategory}
          onAddToCart={handleAddToCart}
          onViewAll={handleViewAll}
        />
      </main>
      <Footer onSelectCategory={handleSelectCategory} onShop={handleViewAll} />
    </div>
  );
}
