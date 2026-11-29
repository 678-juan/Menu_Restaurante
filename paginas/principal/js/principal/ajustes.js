// Menu de ajustes y cambio de tema de la pagina principal.
export function configurarAjustesPrincipal() {

  const page = document.querySelector(".menu-page");

  const popover = document.querySelector("[data-settings]");

  const temaGuardado = localStorage.getItem("temaLaMesa") || "light";
  page.dataset.theme = temaGuardado;
  document.querySelectorAll("[data-theme-value]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.themeValue === temaGuardado);
  });

  document.querySelector("[data-menu-toggle]").addEventListener("click", () => popover.classList.toggle("is-hidden"));

  document.querySelectorAll("[data-theme-value]").forEach((button) => {

    button.addEventListener("click", () => {

      page.dataset.theme = button.dataset.themeValue;

      popover.classList.add("is-hidden");
      localStorage.setItem("temaLaMesa", button.dataset.themeValue);

    });

  });

}
