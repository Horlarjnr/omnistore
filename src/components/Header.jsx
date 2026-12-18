import { useState } from "react";
import { Search, ShoppingCart, ChevronDown, Menu, X } from "lucide-react";
import { categories } from "../data/products.js";

export default function Header({ cartCount, searchQuery, onSearchChange, onShop, onSelectCategory }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setCategoriesOpen(false);
  };

  return (
    <header className="header">
      <div className="header__bar container">
        <a href="#top" className="header__logo" aria-label="OmniStore home">
          <img src="/assets/logo/omnistore-logo.png" alt="OmniStore" />
        </a>

        <nav className={`nav ${menuOpen ? "nav--open" : ""}`} aria-label="Main navigation">
          <a href="#top" className="nav__link nav__link--active" onClick={closeMenus}>Home</a>
          <a
            href="#products"
            className="nav__link"
            onClick={() => {
              onShop();
              closeMenus();
            }}
          >
            Shop
          </a>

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
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(category);
                        closeMenus();
                      }}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <a href="#footer" className="nav__link" onClick={closeMenus}>About</a>
          <a href="#footer" className="nav__link" onClick={closeMenus}>Contact</a>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-button"
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search size={22} />
          </button>
          <div className="cart-icon" aria-label={`Cart with ${cartCount} items`}>
            <ShoppingCart size={28} />
            <span className="cart-icon__count">{cartCount}</span>
          </div>
          <button
            type="button"
            className="icon-button header__menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="searchbar container">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            autoFocus
          />
        </div>
      )}
    </header>
  );
}
