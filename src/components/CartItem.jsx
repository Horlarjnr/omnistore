import { Minus, Plus, Trash2 } from "lucide-react";
import { formatNaira } from "../utils/formatNaira.js";

export default function CartItem({ item, increaseQuantity, decreaseQuantity, removeFromCart }) {
  const { id, title, price, qty, image } = item;

  return (
    <li className="cart-item">
      <div className="cart-item__image">
        {image && <img src={image} alt="" />}
      </div>

      <div className="cart-item__details">
        <h3>{title}</h3>
        <p>{formatNaira(price)}</p>
        <div className="cart-item__quantity">
          <button type="button" aria-label={`Decrease quantity of ${title}`} onClick={() => decreaseQuantity(id)}>
            <Minus size={16} />
          </button>
          <span>{qty}</span>
          <button type="button" aria-label={`Increase quantity of ${title}`} onClick={() => increaseQuantity(id)}>
            <Plus size={16} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="icon-button"
        aria-label={`Remove ${title} from cart`}
        onClick={() => removeFromCart(id)}
      >
        <Trash2 size={20} />
      </button>
    </li>
  );
}
