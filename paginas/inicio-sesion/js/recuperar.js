import { obtenerClienteSupabase } from "../../../compartido/js/supabase/cliente.js";

const form = document.querySelector("[data-form='recover']");
const feedback = document.querySelector(".feedback");
document.body.dataset.theme = localStorage.getItem("temaLaMesa") || "light";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const boton = form.querySelector(".submit-button");
  boton.disabled = true;
  feedback.textContent = "Enviando enlace...";

  try {
    const correo = new FormData(form).get("email");
    const { error } = await obtenerClienteSupabase().auth.resetPasswordForEmail(correo, {
      redirectTo: `${window.location.origin}/paginas/inicio-sesion/inicio-sesion.html`,
    });

    if (error) throw error;
    window.location.href = "enlace-enviado.html";
  } catch (error) {
    feedback.textContent = error.message || "No fue posible enviar el enlace.";
  } finally {
    boton.disabled = false;
  }
});
