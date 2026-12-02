// Renderizado, busqueda y filtrado del catalogo.
const cardTemplate = (product) => `
  <article class="product-card">
    <div class="product-photo">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      ${product.tag && product.tag !== "Clásico"
        ? `<span class="product-tag ${product.tagStyle ? `product-tag--${product.tagStyle}` : ""}">${product.tag}</span>`
        : ""}
    </div>
    <div class="product-info">
      <h2>${product.name}</h2>
      <p>${product.description}</p>
    </div>
    <div class="product-bottom">
      <span class="product-price">${product.price}</span>
      <button
        class="save-product"
        type="button"
        data-save-product="${product.name}"
        aria-label="Guardar ${product.name}"
        aria-pressed="false"
      >
        <img src="../../recursos/iconos/figma-heart-product.svg" alt="" />
      </button>
    </div>
  </article>`;

const emptyMessages = {
  es: "No encontramos platos con esa búsqueda.",
  en: "No dishes matched your search.",
  pt: "Não encontramos pratos para esta busca."
};

export function renderizarProductos(items) {
  const container = document.querySelector("[data-productos]");
  if (!container) return;

  const language = localStorage.getItem("idiomaLaMesa") || "es";
  container.innerHTML = items.length
    ? items.map(cardTemplate).join("")
    : `<p class="empty-productos">${emptyMessages[language] || emptyMessages.es}</p>`;

  container.querySelectorAll("[data-save-product]").forEach((button) => {
    const name = button.dataset.saveProduct;
    const savedItems = JSON.parse(localStorage.getItem("alimentosGuardados") || "[]");
    const isSaved = savedItems.includes(name);
    button.classList.toggle("is-saved", isSaved);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", isSaved ? `Quitar ${name} de guardados` : `Guardar ${name}`);

    button.addEventListener("click", () => {
      const currentItems = JSON.parse(localStorage.getItem("alimentosGuardados") || "[]");
      const alreadySaved = currentItems.includes(name);
      const updatedItems = alreadySaved
        ? currentItems.filter((item) => item !== name)
        : [...currentItems, name];

      localStorage.setItem("alimentosGuardados", JSON.stringify(updatedItems));
      button.classList.toggle("is-saved", !alreadySaved);
      button.setAttribute("aria-pressed", String(!alreadySaved));
      button.setAttribute(
        "aria-label",
        alreadySaved ? `Guardar ${name}` : `Quitar ${name} de guardados`
      );
    });
  });
}

export function configurarFiltrosProductos(items) {
  let selectedCategory = "all";
  const search = document.querySelector("[data-search]");
  const tabs = document.querySelectorAll("[data-category]");
  if (!search || !tabs.length) return;

  const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const filter = () => {
    const query = normalize(search.value.trim());
    renderizarProductos(
      items.filter(
        (item) =>
          (selectedCategory === "all" || item.category === selectedCategory) &&
          normalize(`${item.name} ${item.description}`).includes(query)
      )
    );
  };

  search.addEventListener("input", filter);

  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      selectedCategory = tab.dataset.category;
      tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
      filter();
    })
  );
}
