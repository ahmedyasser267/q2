function initShopFilters() {
  const filterForm = document.getElementById("shopFilters");
  const cards = Array.from(document.querySelectorAll("[data-product-card]"));
  if (!filterForm || !cards.length) return;

  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  if (initialCategory && filterForm.category) {
    filterForm.category.value = initialCategory;
  }

  const apply = () => {
    const category = filterForm.category.value;
    const maxPrice = Number(filterForm.maxPrice.value || 999999);
    const size = filterForm.size.value;

    cards.forEach((card) => {
      const passCategory = category === "all" || card.dataset.category === category;
      const passPrice = Number(card.dataset.price) <= maxPrice;
      const passSize = size === "all" || card.dataset.sizes.includes(size);
      const visible = passCategory && passPrice && passSize;
      card.classList.toggle("filtered-out", !visible);
    });
  };

  filterForm.addEventListener("input", apply);
  apply();
}

window.initShopFilters = initShopFilters;
