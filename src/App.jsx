import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AuthForm from "./components/AuthForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Toast from "./components/Toast";
import { APIService } from "./services/api";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [filters, setFilters] = useState({
    category: [],
    gender: [],
    brand: [],
    minPrice: null,
    maxPrice: null,
  });
  const [toasts, setToasts] = useState([]);

  const api = new APIService();

  useEffect(() => {
    // Auto-login if token exists
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const userData = JSON.parse(atob(token));
        setUser(userData);
        setPage("products");
        api.getCart(userData.id).then(setCart);
        api.getProducts(filters).then(setProducts);
      } catch (e) {
        localStorage.removeItem("token");
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      api.getProducts(filters).then(setProducts);
    }
  }, [user, filters]);

  // 🔔 Toast system
  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("token");
    setPage("login");
    showToast("Logged out successfully", "success");
  };

  const handleFilterApply = async (newFilters) => {
    const filtered = await api.getProducts(newFilters);
    setProducts(filtered);
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar user={user} cart={cart} onNavigate={setPage} onLogout={handleLogout} />

      {/* Page Content */}
      <main className="container">
        {!user && page === "login" && (
          <AuthForm
            type="login"
            api={api}
            onSuccess={(u) => {
              setUser(u);
              setPage("products");
              showToast("Login successful!", "success");
            }}
          />
        )}

        {!user && page === "register" && (
          <AuthForm
            type="register"
            api={api}
            onSuccess={(u) => {
              setUser(u);
              setPage("products");
              showToast("Account created!", "success");
            }}
          />
        )}

        {user && page === "products" && (
          <ProductList
            products={products}
            filters={filters}
            setFilters={setFilters}
            onFilter={handleFilterApply}
            onAddToCart={(id) =>
              api.addToCart(user.id, id).then((c) => {
                setCart(c);
                showToast("Added to cart!", "success");
              })
            }
          />
        )}

        {user && page === "cart" && (
          <Cart
            cart={cart}
            api={api}
            user={user}
            setCart={setCart}
          />
        )}
      </main>

      {/* Toast Notifications */}
      <div>
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            onClose={() =>
              setToasts((prev) => prev.filter((x) => x.id !== t.id))
            }
          />
        ))}
      </div>
    </div>
  );
}
