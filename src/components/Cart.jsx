// src/components/Cart.jsx
import React from "react";

export default function Cart({ cart, api, user, setCart }) {
  const updateQuantity = async (id, qty) => {
    const updated = await api.updateCartItem(user.id, id, qty);
    setCart(updated);
  };

  const removeItem = async (id) => {
    const updated = await api.removeFromCart(user.id, id);
    setCart(updated);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!cart.length) {
    return (
      <div className="cart-container empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2 className="empty-cart-title">Your cart is empty</h2>
        <p className="empty-cart-subtitle">Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Cart</h1>
      </div>

      <div className="cart-content">
        {/* Items */}
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-meta">{item.brand} | {item.category}</p>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ marginLeft: "1rem" }}
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="cart-item-price">
                <p className="cart-item-total">${item.price * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span className="summary-value">${subtotal.toFixed(2)}</span>
          </div>
          <button className="btn checkout-btn">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
