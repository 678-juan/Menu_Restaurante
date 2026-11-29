// Punto de entrada de la pagina principal.
import { productos } from "../../../datos/productos.js";
import { obtenerProductosDisponibles } from "../../../compartido/js/supabase/productos.js";

import { renderizarProductos, configurarFiltrosProductos } from "./principal/catalogo.js";

import { configurarAjustesPrincipal } from "./principal/ajustes.js";
import { obtenerUsuario } from "../../../compartido/js/supabase/autenticacion.js";



configurarAjustesPrincipal();

async function cargarCatalogo() {
  let productosGuardados = [];

  try {
    productosGuardados = await obtenerProductosDisponibles();
  } catch (error) {
    console.error("No se pudieron cargar los productos de Supabase:", error);
  }

  const catalogo = [...productos, ...productosGuardados];
  renderizarProductos(catalogo);
  configurarFiltrosProductos(catalogo);
}

cargarCatalogo();

async function configurarEstadoSesion() {
  const usuario = await obtenerUsuario();
  document.querySelectorAll("[data-enlace-usuario]").forEach((enlace) => {
    enlace.classList.toggle("is-hidden", !usuario);
  });

  const enlaceSesion = document.querySelector("[data-enlace-sesion]");
  if (usuario) {
    enlaceSesion.textContent = "♙  Mi cuenta";
    enlaceSesion.href = "configuracion.html";
  }
}

configurarEstadoSesion();
