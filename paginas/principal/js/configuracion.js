import { cerrarSesion, obtenerUsuario } from "../../../compartido/js/supabase/autenticacion.js";

const temaGuardado = localStorage.getItem("temaLaMesa") || "light";
document.querySelector(".saved-page").dataset.theme = temaGuardado;
document.querySelector("#tema-actual").textContent = temaGuardado === "dark" ? "Oscuro" : "Claro";

document.querySelector("[data-cerrar-sesion]").addEventListener("click", async () => {
  await cerrarSesion();
  window.location.href = "../inicio-sesion/sesion-cerrada.html";
});

document.querySelector("[data-eliminar-cuenta]").addEventListener("click", () => {
  alert("La eliminación de cuenta requiere una confirmación adicional por seguridad.");
});
