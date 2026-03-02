class SpicyCart {
  constructor() {
    this.key = "spicy_cart";
    this.items = JSON.parse(localStorage.getItem(this.key) || "[]");
  }

  save() {
    localStorage.setItem(this.key, JSON.stringify(this.items));
    this.updateBadges();
    this.renderDrawer();
  }

  add(product) {
    const existing = this.items.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
    this.save();
  }

  remove(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this.save();
  }

  updateQty(id, qty) {
    const target = this.items.find((item) => item.id === id);
    if (!target) return;
    target.qty = Math.max(1, qty);
    this.save();
  }

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  updateBadges() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(this.getCount());
    });
  }

  renderDrawer() {
    const list = document.getElementById("cartDrawerItems");
    const total = document.getElementById("cartDrawerTotal");
    if (!list || !total) return;
    const isAr = document.documentElement.lang !== "en";

    const formatMoney = (value) =>
      new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value || 0));

    if (!this.items.length) {
      list.innerHTML = `<p class="text-secondary small mb-0">${isAr ? "السلة فارغة." : "Cart is empty."}</p>`;
      total.textContent = "0 EGP";
      return;
    }

    list.innerHTML = this.items
      .map(
        (item) => `
        <div class="d-flex justify-content-between align-items-center border-bottom border-secondary-subtle py-2">
          <div>
            <div class="fw-semibold">${item.name}</div>
            <div class="small text-secondary">${item.qty} × ${formatMoney(item.price)} EGP</div>
          </div>
          <button class="btn btn-sm btn-outline-dark" data-remove-id="${item.id}">×</button>
        </div>`
      )
      .join("");
    total.textContent = `${formatMoney(this.getTotal())} EGP`;
  }
}

window.SpicyCart = SpicyCart;
