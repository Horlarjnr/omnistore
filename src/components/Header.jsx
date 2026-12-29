import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, ChevronDown, Menu, X } from "lucide-react";

export default function Header({
  search,
  setSearch,
  onSearchSubmit,
  cartCount,
  openCart,
  onShop,
  categories,
  onSelectCategory,
}) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setCategoriesOpen(false);
  };

  return (
    <header className="header">
      <div className="header__bar container">
        <Link to="/" className="header__logo" aria-label="OmniStore home">
          <img src="/assets/logo/omnistore-logo.png" alt="OmniStore" />
        </Link>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`} aria-label="Main navigation">
          <Link
            to="/"
            className={`nav__link ${pathname === "/" ? "nav__link--active" : ""}`}
            onClick={() => {
              closeMenus();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Home
          </Link>
          <Link
            to="/"
            className="nav__link"
            onClick={(event) => {
              event.preventDefault();
              onShop();
              closeMenus();
            }}
          >
            Shop
          </Link>

          <div className="nav__dropdown">
            <button
              type="button"
              className="nav__link nav__link--button"
              aria-expanded={categoriesOpen}
              onClick={() => setCategoriesOpen((open) => !open)}
            >
              Categories <ChevronDown size={16} />
            </button>
            {categoriesOpen && (
              <ul className="nav__menu">
                {categories.map(({ slug, name }) => (
                  <li key={slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(slug);
                        closeMenus();
                      }}
                    >
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <a href="#footer" className="nav__link" onClick={closeMenus}>About</a>
          <a href="#footer" className="nav__link" onClick={closeMenus}>Contact</a>
        </nav>

        <form
          className="header__search"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit();
          }}
        >
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>

        <div className="header__actions">
          <button
            type="button"
            className="icon-button cart-icon"
            aria-label={`Open cart, ${cartCount} items`}
            onClick={openCart}
          >
            <ShoppingCart size={28} />
            <span className="cart-icon__count">{cartCount}</span>
          </button>
          <button
            type="button"
            className="icon-button header__menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
