import { productos } from "../../../datos/productos.js";
import { obtenerProductosDisponibles } from "../../../compartido/js/supabase/productos.js";
import { renderizarProductos } from "./principal/catalogo.js";

const contenedor = document.querySelector("[data-guardados]");
const buscador = document.querySelector("[data-buscar-guardados]");
const tema = localStorage.getItem("temaLaMesa") || "light";
document.querySelector(".saved-page").dataset.theme = tema;

const normalizar = (valor) => valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

async function cargarGuardados() {
  let guardadosSupabase = [];
  try {
    guardadosSupabase = await obtenerProductosDisponibles();
  } catch (error) {
    console.error(error);
  }

  const nombresGuardados = JSON.parse(localStorage.getItem("alimentosGuardados") || "[]");
  const productosGuardados = [...productos, ...guardadosSupabase]
    .filter((producto) => nombresGuardados.includes(producto.name));

  const mostrar = (consulta = "") => {
    const coincidencias = productosGuardados.filter((producto) =>
      normalizar(`${producto.name} ${producto.description}`).includes(normalizar(consulta))
    );
    contenedor.innerHTML = "";
    if (!coincidencias.length) {
      contenedor.innerHTML = '<p class="saved-empty">Aún no tienes alimentos guardados.</p>';
      return;
    }
    coincidencias.forEach((producto) => {
      const articulo = document.createElement("article");
      articulo.className = "product-card";
      articulo.innerHTML = `
        <div class="product-photo">
          <img src="${producto.image}" alt="${producto.name}" />
          <span class="product-tag">${producto.tag}</span>
        </div>
        <div class="product-info"><h2>${producto.name}</h2><p>${producto.description}</p></div>
        <div class="product-bottom"><span class="product-price">${producto.price}</span>
          <button class="add-product quitar-guardado" type="button" data-nombre="${producto.name}" aria-label="Quitar de guardados">×</button>
        </div>`;
      contenedor.appendChild(articulo);
    });
  };

  buscador.addEventListener("input", () => mostrar(buscador.value.trim()));
  contenedor.addEventListener("click", (event) => {
    const boton = event.target.closest("[data-nombre]");
    if (!boton) return;
    const restantes = nombresGuardados.filter((nombre) => nombre !== boton.dataset.nombre);
    localStorage.setItem("alimentosGuardados", JSON.stringify(restantes));
    mostrar(buscador.value.trim());
  });
  mostrar();
}

document.querySelector("[data-explorar]").addEventListener("click", () => {
  window.location.href = "principal.html";
});

cargarGuardados();
