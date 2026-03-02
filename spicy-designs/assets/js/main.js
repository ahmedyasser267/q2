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
    const handleNavigate = (card, e) => {
      if (!card) return;
      if (e.target.closest("button, a, input, select, textarea, label")) return;
      const link = card.dataset.link;
      if (link) window.location.href = link;
    };

    document.querySelectorAll(".product-card[data-link]").forEach((card) => {
      card.tabIndex = 0;
      card.addEventListener("click", (e) => {
        handleNavigate(card, e);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleNavigate(card, e);
        }
      });
    });

    document.querySelectorAll(".product-card:not([data-link])").forEach((card) => {
      const btn = card.querySelector("[data-add-to-cart]");
      const id = btn?.dataset?.id;
      if (!id) return;
      card.dataset.link = `product.html?id=${id}`;
      card.tabIndex = 0;
      card.addEventListener("click", (e) => {
        handleNavigate(card, e);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleNavigate(card, e);
        }
      });
    });

    document.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card[data-link]");
      if (!card) return;
      if (e.target.closest("button, a, input, select, textarea, label")) return;
      const link = card.dataset.link;
      if (link) window.location.href = link;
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

  const initLuxuryCursor = () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.classList.add("cursor-luxury");

    const dot = document.createElement("div");
    dot.className = "lux-cursor-dot";

    const ring = document.createElement("div");
    ring.className = "lux-cursor-ring";

    const aura = document.createElement("div");
    aura.className = "lux-cursor-aura";

    document.body.append(aura, ring, dot);

    const interactiveSel = "a, button, .product-card, .nav-link, [role='button']";
    const ctaSel = "[data-add-to-cart]";
    const imageSel = ".product-media, .product-main-figure, .category-card, .lookbook-card, .instagram-grid a, .instagram-grid img";
    const textSel = "input, textarea, select, [contenteditable='true']";

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPos = { x: mouse.x, y: mouse.y };
    const ringPos = { x: mouse.x, y: mouse.y };
    const auraPos = { x: mouse.x, y: mouse.y };

    let currentMagnetic = null;
    let isVisible = true;

    const setState = () => {
      ring.textContent = "";
    };

    const clearState = () => {
      document.body.classList.remove("cursor-hover", "cursor-shimmer", "cursor-cta", "cursor-image", "cursor-text");
      currentMagnetic = null;
      setState();
    };

    const applyStateFromElement = (element) => {
      clearState();
      if (!element) return;

      const textTarget = element.closest(textSel);
      if (textTarget) {
        document.body.classList.add("cursor-text");
        return;
      }

      const ctaTarget = element.closest(ctaSel);
      if (ctaTarget) {
        document.body.classList.add("cursor-hover", "cursor-shimmer", "cursor-cta");
        currentMagnetic = ctaTarget;
        setState();
        return;
      }

      const imageTarget = element.closest(imageSel);
      if (imageTarget) {
        document.body.classList.add("cursor-image");
        setState();
        return;
      }

      const interactiveTarget = element.closest(interactiveSel);
      if (interactiveTarget) {
        document.body.classList.add("cursor-hover", "cursor-shimmer");
        currentMagnetic = interactiveTarget;
        setState();
      }
    };

    const syncStateAtPointer = () => {
      const el = document.elementFromPoint(mouse.x, mouse.y);
      applyStateFromElement(el);
    };

    document.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        aura.style.opacity = "1";
      }
      syncStateAtPointer();
    });

    document.addEventListener("selectionchange", () => {
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed) {
        document.body.classList.add("cursor-text");
        currentMagnetic = null;
        setState();
      } else {
        syncStateAtPointer();
      }
    });

    window.addEventListener("mouseout", (e) => {
      if (e.relatedTarget) return;
      isVisible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      aura.style.opacity = "0";
    });

    const animate = () => {
      const textMode = document.body.classList.contains("cursor-text");

      let targetX = mouse.x;
      let targetY = mouse.y;

      if (!textMode && currentMagnetic) {
        const rect = currentMagnetic.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX = centerX + (mouse.x - centerX) * 0.16;
        targetY = centerY + (mouse.y - centerY) * 0.16;
      }

      dotPos.x += (mouse.x - dotPos.x) * 0.45;
      dotPos.y += (mouse.y - dotPos.y) * 0.45;
      ringPos.x += (targetX - ringPos.x) * 0.2;
      ringPos.y += (targetY - ringPos.y) * 0.2;
      auraPos.x += (targetX - auraPos.x) * 0.1;
      auraPos.y += (targetY - auraPos.y) * 0.1;

      dot.style.left = `${dotPos.x}px`;
      dot.style.top = `${dotPos.y}px`;
      ring.style.left = `${ringPos.x}px`;
      ring.style.top = `${ringPos.y}px`;
      aura.style.left = `${auraPos.x}px`;
      aura.style.top = `${auraPos.y}px`;

      requestAnimationFrame(animate);
    };

    animate();
  };

  const wireCategoryNavigation = () => {
    document.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, input, select, textarea, label")) return;
        const link = card.closest("a[href]") || card.querySelector("a[href]");
        if (link?.href) {
          window.location.href = link.href;
        }
      });
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    language.apply(localStorage.getItem("sd_lang") || "ar");
    cart.updateBadges();
    cart.renderDrawer();
    wireLanguageButtons();
    wireCartDrawer();
    wireAddToCart();
    wireCardNavigation();
    wireCategoryNavigation();
    wireCurrency();
    // Custom cursor disabled per latest UX request.
    // initLuxuryCursor();
    if (window.initAnimations) window.initAnimations();
    if (window.initShopFilters) window.initShopFilters();
  });
})();
