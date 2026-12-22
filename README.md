# OmniStore

A modern e-commerce storefront homepage built with React and Vite (Week 1 – Product Grid with Components & Props).

## Features
- Reusable components: `Header`, `Hero`, `ProductGrid`, `ProductCard`, `Footer`
- Product data kept separate in `src/data/products.js` and passed to cards through props
- Product list rendered with `.map()` and unique `key`s
- Prices formatted in Nigerian Naira (NGN)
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
├── components/   Header, Hero, ProductCard, ProductGrid, Cart, CartItem, Footer
├── data/         products.js
├── utils/        formatNaira.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
public/assets/    logo, hero, products, backgrounds, states
```

## Adding a product
Add a new object (`id`, `title`, `price`, `category`, `image`) to `src/data/products.js` and a new card appears automatically.

## Tech
React 18, Vite, lucide-react
