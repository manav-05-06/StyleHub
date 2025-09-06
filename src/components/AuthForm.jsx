// src/components/AuthForm.jsx
import React, { useState } from "react";

export default function AuthForm({ type, onSuccess, api }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      let res;
      if (type === "login") {
        res = await api.login({ email: form.email, password: form.password });
      } else {
        res = await api.register({
          name: form.name,
          email: form.email,
          password: form.password,
        });
      }
      onSuccess(res.user); // set user in App.jsx
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">
            {type === "login" ? "Welcome Back" : "Join StyleHub"}
          </h1>
          <p className="auth-subtitle">
            {type === "login"
              ? "Login to your account"
              : "Create your account"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {type === "register" && (
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary">
            {type === "login" ? "Login" : "Register"}
          </button>
        </form>

        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          {type === "login" ? (
            <>
              Don’t have an account?{" "}
              <span
                style={{ color: "var(--primary)", cursor: "pointer" }}
                onClick={() => window.location.reload()} // TODO: handled by App
              >
                Register
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                style={{ color: "var(--primary)", cursor: "pointer" }}
                onClick={() => window.location.reload()} // TODO: handled by App
              >
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
