import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";
import { products } from "./data/products.js";
import "./App.css";

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  // ---------- Cart actions (always return a new array) ----------
  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const onAddToCart = (product) => {
    setCart((currentCart) => {
      const alreadyInCart = currentCart.some((item) => item.id === product.id);

      if (alreadyInCart) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      const { id, title, price } = product;
      return [...currentCart, { id, title, price, qty: 1 }];
    });
  };

  // Derived values: calculated on every render, never stored in state.
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  // ---------- Search and categories ----------
  // Typing searches the whole catalogue, so any category filter is cleared.
  const handleSearchChange = (value) => {
    setSearch(value);
    setActiveCategory("All");
  };

  const handleViewAll = () => {
    setSearch("");
    setActiveCategory("All");
    scrollToProducts();
  };

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setSearch("");
    scrollToProducts();
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={handleSearchChange}
        onSearchSubmit={scrollToProducts}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        onShop={handleViewAll}
        onSelectCategory={handleSelectCategory}
      />
      <main>
        <Hero onShopNow={scrollToProducts} />
        <ProductGrid
          products={filteredProducts}
          search={search}
          activeCategory={activeCategory}
          onClearSearch={() => setSearch("")}
          onAddToCart={onAddToCart}
          onViewAll={handleViewAll}
        />
      </main>
      <Footer onSelectCategory={handleSelectCategory} onShop={handleViewAll} />

      {isCartOpen && (
        <Cart
          cart={cart}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onClose={() => setIsCartOpen(false)}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          removeFromCart={removeFromCart}
        />
      )}
    </div>
  );
}
