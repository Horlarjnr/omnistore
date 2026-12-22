import { useState } from "react";
import { X, ShoppingBag, ShoppingCart, ArrowRight } from "lucide-react";
import CartItem from "./CartItem.jsx";
import { products } from "../data/products.js";
import { formatNaira } from "../utils/formatNaira.js";

export default function Cart({
  cart,
  cartCount,
  cartTotal,
  onClose,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  return (
    <div className="cart" onKeyDown={(event) => event.key === "Escape" && onClose()}>
      <div className="cart__overlay" onClick={onClose} aria-hidden="true" />

      <aside className="cart__drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart__header">
          <span className="cart__badge">
            <ShoppingBag size={20} />
          </span>
          <h2 id="cart-title">Your Cart ({cartCount})</h2>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={onClose} autoFocus>
            <X size={24} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart__empty">
            <ShoppingCart size={56} />
            <h3>Your cart is empty</h3>
            <p>Add a product and it will show up here.</p>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="cart__items">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  image={products.find((product) => product.id === item.id)?.image}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  removeFromCart={removeFromCart}
                />
              ))}
            </ul>

            <div className="cart__footer">
              <div className="cart__subtotal">
                <span>Subtotal</span>
                <strong>{formatNaira(cartTotal)}</strong>
              </div>
              <button
                type="button"
                className="btn btn--dark cart__checkout"
                onClick={() => setCheckoutMessage("Checkout coming soon")}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              {checkoutMessage && (
                <p className="cart__message" role="status">{checkoutMessage}</p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
