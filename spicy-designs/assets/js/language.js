class LanguageSystem {
  constructor() {
    this.current = localStorage.getItem("sd_lang") || "ar";
  }

  apply(lang = this.current) {
    this.current = lang;
    const isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.body.classList.toggle("en-mode", !isAr);

    document.querySelectorAll("[data-ar]").forEach((el) => {
      const next = isAr ? el.dataset.ar : el.dataset.en;
      if (next !== undefined) el.textContent = next;
    });

    document.querySelectorAll("[data-ar-placeholder]").forEach((el) => {
      const next = isAr ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
      if (next !== undefined) el.placeholder = next;
    });

    const arBtn = document.getElementById("langAr");
    const enBtn = document.getElementById("langEn");
    if (arBtn && enBtn) {
      arBtn.classList.toggle("active", isAr);
      enBtn.classList.toggle("active", !isAr);
    }

    localStorage.setItem("sd_lang", lang);
  }

  toggle() {
    this.apply(this.current === "ar" ? "en" : "ar");
  }
}

window.LanguageSystem = LanguageSystem;
