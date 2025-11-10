import React from "react";
import { useCart } from "../context/CartContext";
import "../style/cart.css";

function Cart() {
  const { cartItems, isCartOpen, toggleCart, removeFromCart } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="cart-panel">
      <div className="cart-header">
        <h3>Your Cart</h3>
        <button onClick={toggleCart}>Close</button>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img src={require(`../assets/${item.image}`)} alt={item.title} />
                <div>
                  <h4>{item.title}</h4>
                  <p>₹{item.price}</p>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-footer">
            <p>Thank you for shopping with us! Your support means a lot.</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
       