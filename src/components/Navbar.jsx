// src/components/Navbar.jsx
import React from "react";

export default function Navbar({ user, cart, onNavigate, onLogout }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Logo */}
        <div className="logo" onClick={() => onNavigate("products")}>
          StyleHub
        </div>

        {/* Menu */}
        <div className="nav-menu">
          {user ? (
            <>
              <div className="nav-item" onClick={() => onNavigate("products")}>
                Products
              </div>
              <div className="nav-item cart-icon" onClick={() => onNavigate("cart")}>
                🛒 Cart
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
              <div className="nav-item">👤 {user.email}</div>
              <button className="btn btn-secondary" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-primary" onClick={() => onNavigate("login")}>
                Login
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate("register")}>
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
