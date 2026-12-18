// Product catalogue. Prices are plain numbers in Nigerian Naira (NGN).
// Image paths point to files inside public/assets (served from "/").
export const products = [
  { id: 1, title: "Wireless Earbuds", price: 45000, category: "Electronics", image: "/assets/products/earbuds.png" },
  { id: 2, title: "Smart Watch", price: 75000, category: "Electronics", image: "/assets/products/smartwatch.png" },
  { id: 3, title: "Sneakers", price: 60000, category: "Fashion", image: "/assets/products/sneakers.png" },
  { id: 4, title: "Laptop Backpack", price: 40000, category: "Bags", image: "/assets/products/backpack.png" },
  { id: 5, title: "Headphones", price: 50000, category: "Electronics", image: "/assets/products/headphones.png" },
  { id: 6, title: "Polo Shirt", price: 25000, category: "Fashion", image: "/assets/products/polo-shirt.png" },
  { id: 7, title: "Water Bottle", price: 15000, category: "Home & Living", image: "/assets/products/water-bottle.png" },
  { id: 8, title: "Cap", price: 12000, category: "Accessories", image: "/assets/products/cap.png" },
];

export const categories = ["Electronics", "Fashion", "Bags", "Home & Living", "Accessories"];
