import { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import { formatCategory } from "./utils/formatCategory.js";
import "./App.css";

const PRODUCTS_URL = "https://dummyjson.com/products?limit=30";
const CATEGORIES_URL = "https://dummyjson.com/products/categories";

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const [products, setProducts] = useState([]);
  const [apiCategories, setApiCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [wantsProducts, setWantsProducts] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  // ---------- Fetch products (runs once, and again only on retry) ----------
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        setProducts(data.products ?? []);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(true);
        setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  // Categories are optional: if this request fails, names are built from the slugs.
  useEffect(() => {
    const controller = new AbortController();

    fetch(CATEGORIES_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then(setApiCategories)
      .catch(() => {});

    return () => controller.abort();
  }, []);

  // Only offer categories that have at least one of the 30 loaded products.
  const loadedSlugs = new Set(products.map((product) => product.category));
  const categories = [...loadedSlugs].map((slug) => ({
    slug,
    name: apiCategories.find((category) => category.slug === slug)?.name ?? formatCategory(slug),
  }));

  // ---------- Scrolling ----------
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Scroll to the grid once we are on the homepage and it has been rendered.
  useEffect(() => {
    if (!wantsProducts || pathname !== "/" || loading) return;
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setWantsProducts(false);
  }, [wantsProducts, pathname, loading]);

  const goToProducts = () => {
    if (pathname !== "/") navigate("/");
    setWantsProducts(true);
  };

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

  const onAddToCart = (product, quantity = 1) => {
    setCart((currentCart) => {
      const alreadyInCart = currentCart.some((item) => item.id === product.id);

      if (alreadyInCart) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }

      // image is kept so the drawer can show products from any page.
      const { id, title, price, thumbnail } = product;
      return [...currentCart, { id, title, price, image: thumbnail, qty: quantity }];
    });
  };

  // Derived values: calculated on every render, never stored in state.
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  // ---------- Search and categories ----------
  const handleSearchChange = (value) => {
    setSearch(value);
    if (pathname !== "/") navigate("/");
  };

  const handleViewAll = () => {
    setSearch("");
    setActiveCategory("All");
    goToProducts();
  };

  // From the menus: show the whole category.
  const handleSelectCategory = (slug) => {
    setActiveCategory(slug);
    setSearch("");
    goToProducts();
  };

  // Search and category filter work together.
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
        onSearchSubmit={goToProducts}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        onShop={handleViewAll}
        categories={categories}
        onSelectCategory={handleSelectCategory}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                loading={loading}
                error={error}
                onRetry={() => setRetryCount((count) => count + 1)}
                products={filteredProducts}
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                search={search}
                onClearSearch={() => setSearch("")}
                onAddToCart={onAddToCart}
                onViewAll={handleViewAll}
                onShopNow={goToProducts}
              />
            }
          />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={onAddToCart} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer categories={categories} onSelectCategory={handleSelectCategory} onShop={handleViewAll} />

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
