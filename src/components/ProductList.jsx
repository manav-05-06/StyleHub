// src/components/ProductList.jsx
import React from "react";
import Filters from "./Filters";

export default function ProductList({ products, onAddToCart, filters, setFilters, onFilter }) {
  if (!products.length) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="products-container">
      {/* Filters Sidebar */}
      <Filters filters={filters} setFilters={setFilters} onApply={onFilter} />

      {/* Products Grid */}
      <div className="products-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} className="product-image" />

            <div className="product-info">
              <div className="product-brand">{p.brand}</div>
              <h3 className="product-name">{p.name}</h3>
              <div className="product-price">
                ${p.price}
                <span className="product-old-price">${p.oldPrice}</span>
              </div>

              <div className="product-actions">
                <button
                  className="btn-add-cart"
                  onClick={() => onAddToCart(p.id)}
                >
                  Add to Cart
                </button>
                <button className="btn-wishlist">♡</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
