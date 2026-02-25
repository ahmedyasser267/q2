(() => {
  const language = new window.LanguageSystem();
  const cart = new window.SpicyCart();
  window.spicyCart = cart;

  const wireLanguageButtons = () => {
    const arBtn = document.getElementById("langAr");
    const enBtn = document.getElementById("langEn");
    if (!arBtn || !enBtn) return;
    arBtn.addEventListener("click", () => language.apply("ar"));
    enBtn.addEventListener("click", () => language.apply("en"));
  };

  const wireCartDrawer = () => {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("cartBackdrop");
    const openButtons = document.querySelectorAll("[data-open-cart]");
    const closeButton = document.getElementById("closeCartDrawer");

    const open = () => {
      if (!drawer || !backdrop) return;
      drawer.classList.add("open");
      backdrop.classList.add("show");
    };

    const close = () => {
      if (!drawer || !backdrop) return;
      drawer.classList.remove("open");
      backdrop.classList.remove("show");
    };

    openButtons.forEach((btn) => btn.addEventListener("click", open));
    if (closeButton) closeButton.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);

    document.addEventListener("spicy:openCart", open);
  };

  const wireAddToCart = () => {
    document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = {
          id: btn.dataset.id,
          name: btn.dataset.name,
          price: Number(btn.dataset.price || 0)
        };
        cart.add(product);
        document.dispatchEvent(new Event("spicy:openCart"));
      });
    });

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-remove-id]");
      if (target) {
        cart.remove(target.dataset.removeId);
      }
    });
  };

  const wireCardNavigation = () => {
    document.querySelectorAll(".product-card[data-link]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, select, textarea, label")) return;
        const link = card.dataset.link;
        if (link) window.location.href = link;
      });
    });

    document.querySelectorAll(".product-card:not([data-link])").forEach((card) => {
      const btn = card.querySelector("[data-add-to-cart]");
      const id = btn?.dataset?.id;
      if (!id) return;
      card.dataset.link = `product.html?id=${id}`;
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, select, textarea, label")) return;
        window.location.href = `product.html?id=${id}`;
      });
    });
  };

  const wireCurrency = () => {
    const currencyBtn = document.getElementById("currencyToggle");
    if (!currencyBtn) return;
    let currency = localStorage.getItem("sd_currency") || "EGP";
    const apply = () => {
      currencyBtn.textContent = currency;
      document.querySelectorAll("[data-price-egp]").forEach((el) => {
        const egp = Number(el.dataset.priceEgp || 0);
        const value =
          currency === "EGP"
            ? `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(egp)} EGP`
            : `$${(egp / 49).toFixed(2)} USD`;
        el.classList.add("price-value");
        el.textContent = value;
      });
      localStorage.setItem("sd_currency", currency);
    };

    currencyBtn.addEventListener("click", () => {
      currency = currency === "EGP" ? "USD" : "EGP";
      apply();
    });
    apply();
  };

  document.addEventListener("DOMContentLoaded", () => {
    language.apply(localStorage.getItem("sd_lang") || "ar");
    cart.updateBadges();
    cart.renderDrawer();
    wireLanguageButtons();
    wireCartDrawer();
    wireAddToCart();
    wireCardNavigation();
    wireCurrency();
    if (window.initAnimations) window.initAnimations();
    if (window.initShopFilters) window.initShopFilters();
  });
})();
