const translations = {
  es: {
    menu: "Menú",
    search: "Buscar platos...",
    categories: "Categorías",
    all: "Todos",
    starters: "Entradas",
    mains: "Platos Fuertes",
    desserts: "Postres",
    drinks: "Bebidas",
    soups: "Sopas",
    kicker: "Restaurante Artesanal",
    title: "Explora Nuestro Menú",
    description: "Platos artesanales preparados con ingredientes locales de la más alta calidad.",
    signIn: "Iniciar sesión",
    saved: "Mis Guardados",
    languages: "Idiomas",
    copyright: "© 2026 La Mesa. Todos los derechos reservados.",
    legal: "Política de Privacidad | Términos y Condiciones",
    location: "Armenia, Quindío, Colombia"
  },
  en: {
    menu: "Menu",
    search: "Search dishes...",
    categories: "Categories",
    all: "All",
    starters: "Starters",
    mains: "Main courses",
    desserts: "Desserts",
    drinks: "Drinks",
    soups: "Soups",
    kicker: "Artisan Restaurant",
    title: "Explore Our Menu",
    description: "Artisan dishes prepared with the finest locally sourced ingredients.",
    signIn: "Sign in",
    saved: "My Favorites",
    languages: "Languages",
    copyright: "© 2026 La Mesa. All rights reserved.",
    legal: "Privacy Policy | Terms and Conditions",
    location: "Armenia, Quindío, Colombia"
  },
  pt: {
    menu: "Menu",
    search: "Buscar pratos...",
    categories: "Categorias",
    all: "Todos",
    starters: "Entradas",
    mains: "Pratos principais",
    desserts: "Sobremesas",
    drinks: "Bebidas",
    soups: "Sopas",
    kicker: "Restaurante Artesanal",
    title: "Explore nosso cardápio",
    description: "Pratos artesanais preparados com ingredientes locais da mais alta qualidade.",
    signIn: "Entrar",
    saved: "Meus favoritos",
    languages: "Idiomas",
    copyright: "© 2026 La Mesa. Todos os direitos reservados.",
    legal: "Política de Privacidade | Termos e Condições",
    location: "Armenia, Quindío, Colômbia"
  }
};

const iconPaths = {
  light: {
    user: "figma-user-light.svg",
    heart: "figma-heart-light.svg",
    globe: "figma-globe-light.svg",
    sun: "figma-sun-light.svg",
    moon: "figma-moon-light.svg"
  },
  dark: {
    user: "figma-user-dark.svg",
    heart: "figma-heart-dark.svg",
    globe: "figma-globe-dark.svg",
    sun: "figma-sun-dark.svg",
    moon: "figma-moon-dark.svg"
  }
};

export function configurarAjustesPrincipal() {
  const page = document.querySelector(".menu-page");
  const header = document.querySelector(".menu-header");
  const popover = document.querySelector("[data-settings]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const languageToggle = document.querySelector("[data-language-toggle]");
  const languageOptions = document.querySelector("[data-language-options]");

  if (!page || !header || !popover || !menuToggle || !languageToggle || !languageOptions) {
    return;
  }

  const applyTheme = (theme) => {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    page.dataset.theme = selectedTheme;
    localStorage.setItem("temaLaMesa", selectedTheme);

    document.querySelectorAll("[data-theme-value]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeValue === selectedTheme));
    });

    document.querySelectorAll("[data-theme-icon]").forEach((icon) => {
      const iconName = icon.dataset.themeIcon;
      icon.src = `../../recursos/iconos/${iconPaths[selectedTheme][iconName]}`;
    });
  };

  const applyLanguage = (language) => {
    const selectedLanguage = translations[language] ? language : "es";
    const labels = translations[selectedLanguage];
    document.documentElement.lang = selectedLanguage;
    localStorage.setItem("idiomaLaMesa", selectedLanguage);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = labels[element.dataset.i18n];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = labels[element.dataset.i18nPlaceholder];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", labels[element.dataset.i18nAria]);
    });

    document.querySelectorAll("[data-language-value]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageValue === selectedLanguage));
    });
  };

  const closeMenu = () => {
    popover.hidden = true;
    languageOptions.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    languageToggle.setAttribute("aria-expanded", "false");
  };

  applyTheme(localStorage.getItem("temaLaMesa"));
  applyLanguage(localStorage.getItem("idiomaLaMesa"));

  menuToggle.addEventListener("click", () => {
    const isOpening = popover.hidden && languageOptions.hidden;
    popover.hidden = !isOpening;
    languageOptions.hidden = true;
    menuToggle.setAttribute("aria-expanded", String(isOpening));
    languageToggle.setAttribute("aria-expanded", "false");
  });

  languageToggle.addEventListener("click", () => {
    const isOpening = languageOptions.hidden;
    popover.hidden = true;
    languageOptions.hidden = !isOpening;
    languageToggle.setAttribute("aria-expanded", String(isOpening));
    menuToggle.setAttribute("aria-expanded", String(isOpening));
  });

  document.querySelectorAll("[data-theme-value]").forEach((button) => {
    button.addEventListener("click", () => applyTheme(button.dataset.themeValue));
  });

  document.querySelectorAll("[data-language-value]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.languageValue);
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });
}
