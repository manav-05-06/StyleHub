// src/components/Filters.jsx
import React, { useState } from "react";

export default function Filters({ filters, setFilters, onApply }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleCheckbox = (type, value) => {
    const current = localFilters[type] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setLocalFilters({ ...localFilters, [type]: updated });
  };

  const handlePriceChange = (e) => {
    setLocalFilters({ ...localFilters, [e.target.name]: Number(e.target.value) });
  };

  const applyFilters = () => {
    setFilters(localFilters);
    onApply(localFilters);
  };

  return (
    <div className="filters-sidebar">
      {/* Category */}
      <div className="filter-section">
        <div className="filter-title">Category</div>
        {["Shoes", "Clothing", "Accessories"].map((cat) => (
          <div className="filter-option" key={cat}>
            <input
              type="checkbox"
              checked={localFilters.category?.includes(cat)}
              onChange={() => handleCheckbox("category", cat)}
            />
            {cat}
          </div>
        ))}
      </div>

      {/* Gender */}
      <div className="filter-section">
        <div className="filter-title">Gender</div>
        {["Men", "Women", "Unisex"].map((g) => (
          <div className="filter-option" key={g}>
            <input
              type="checkbox"
              checked={localFilters.gender?.includes(g)}
              onChange={() => handleCheckbox("gender", g)}
            />
            {g}
          </div>
        ))}
      </div>

      {/* Brand */}
      <div className="filter-section">
        <div className="filter-title">Brand</div>
        {["Nike", "Adidas", "Puma", "Reebok", "Under Armour"].map((b) => (
          <div className="filter-option" key={b}>
            <input
              type="checkbox"
              checked={localFilters.brand?.includes(b)}
              onChange={() => handleCheckbox("brand", b)}
            />
            {b}
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <div className="filter-title">Price Range</div>
        <div className="price-range">
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            className="price-input"
            value={localFilters.minPrice || ""}
            onChange={handlePriceChange}
          />
          -
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            className="price-input"
            value={localFilters.maxPrice || ""}
            onChange={handlePriceChange}
          />
        </div>
      </div>

      <button className="btn btn-primary" onClick={applyFilters}>
        Apply Filters
      </button>
    </div>
  );
}
