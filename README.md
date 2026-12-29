# OmniStore

A modern e-commerce storefront homepage built with React and Vite (Week 1 – Product Grid with Components & Props).

## Features
- Reusable components: `Header`, `Hero`, `ProductGrid`, `ProductCard`, `Footer`
- 30 products fetched from the [DummyJSON API](https://dummyjson.com/docs/products) with `useEffect`
- Product detail pages at `/product/:id` with image gallery, quantity selector and tabs
- Routing with React Router, plus loading, error and 404 screens
- Product list rendered with `.map()` and unique `key`s
- Prices formatted in Nigerian Naira (the API numbers are shown unconverted)
- Shopping cart drawer: add, increase, decrease and remove items, with live count and Naira subtotal
- Live product search by name, category filtering, "View All Products"
- Newsletter form with basic validation feedback
- Responsive layout (4 / 2 / 1 columns)

## Getting started
```bash
npm install
npm run dev
```
Then open the local URL shown in the terminal (usually http://localhost:5173).

## Project structure
```
src/
├── components/   Header, Hero, ProductCard, ProductGrid, Cart, CartItem, Loading, ErrorState, StatePanel, Footer
├── pages/        Home, ProductDetail, NotFound
├── data/         products.js (old Week 1 data, no longer used)
├── utils/        formatNaira.js, formatCategory.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
public/assets/    logo, hero, products, backgrounds, states
```

## Product data
Products now come from the API, so no local editing is needed.

## Tech
React 18, React Router, Vite, lucide-react
