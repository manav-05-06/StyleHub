// src/services/api.js
export class APIService {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users") || "[]");
    this.products = this.generateProducts();
    this.carts = JSON.parse(localStorage.getItem("carts") || "{}");
  }

  generateProducts() {
    const products = [];
    const brands = ["Nike", "Adidas", "Puma", "Reebok", "Under Armour"];
    const categories = ["Shoes", "Clothing", "Accessories"];
    const genders = ["Men", "Women", "Unisex"];

    for (let i = 1; i <= 50; i++) {
      products.push({
        id: i,
        name: `Product ${i}`,
        brand: brands[Math.floor(Math.random() * brands.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        gender: genders[Math.floor(Math.random() * genders.length)],
        price: Math.floor(Math.random() * 200) + 50,
        oldPrice: Math.floor(Math.random() * 250) + 100,
        image: `https://picsum.photos/300/300?random=${i}`,
        description: `High-quality item for ultimate comfort and style.`,
        inStock: Math.random() > 0.1,
      });
    }
    return products;
  }

  // ----------------- AUTH -----------------
  async register({ name, email, password }) {
    const existing = this.users.find((u) => u.email === email);
    if (existing) throw new Error("User already exists");

    const user = {
      id: Date.now(),
      name,
      email,
      password: btoa(password), // simple encoding
    };
    this.users.push(user);
    localStorage.setItem("users", JSON.stringify(this.users));

    const token = btoa(JSON.stringify({ id: user.id, email: user.email }));
    localStorage.setItem("token", token);

    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }

  async login({ email, password }) {
    const user = this.users.find(
      (u) => u.email === email && u.password === btoa(password)
    );
    if (!user) throw new Error("Invalid credentials");

    const token = btoa(JSON.stringify({ id: user.id, email: user.email }));
    localStorage.setItem("token", token);

    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }

  // ----------------- PRODUCTS -----------------
  async getProducts(filters = {}) {
    let filtered = [...this.products];

    if (filters.category?.length)
      filtered = filtered.filter((p) => filters.category.includes(p.category));

    if (filters.gender?.length)
      filtered = filtered.filter((p) => filters.gender.includes(p.gender));

    if (filters.minPrice)
      filtered = filtered.filter((p) => p.price >= filters.minPrice);

    if (filters.maxPrice)
      filtered = filtered.filter((p) => p.price <= filters.maxPrice);

    if (filters.brand?.length)
      filtered = filtered.filter((p) => filters.brand.includes(p.brand));

    return filtered;
  }

  // ----------------- CART -----------------
  async getCart(userId) {
    return this.carts[userId] || [];
  }

  async addToCart(userId, productId) {
    if (!this.carts[userId]) this.carts[userId] = [];

    const product = this.products.find((p) => p.id === productId);
    const existing = this.carts[userId].find((item) => item.id === productId);

    if (existing) {
      existing.quantity += 1;
    } else {
      this.carts[userId].push({ ...product, quantity: 1 });
    }

    localStorage.setItem("carts", JSON.stringify(this.carts));
    return this.carts[userId];
  }

  async updateCartItem(userId, productId, quantity) {
    if (this.carts[userId]) {
      const item = this.carts[userId].find((i) => i.id === productId);
      if (item) {
        if (quantity <= 0) {
          this.carts[userId] = this.carts[userId].filter(
            (i) => i.id !== productId
          );
        } else {
          item.quantity = quantity;
        }
      }
      localStorage.setItem("carts", JSON.stringify(this.carts));
    }
    return this.carts[userId] || [];
  }

  async removeFromCart(userId, productId) {
    return this.updateCartItem(userId, productId, 0);
  }
}
