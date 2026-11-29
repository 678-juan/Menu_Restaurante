// Inicializaci?n de la vista de registro.
import { configurarFormularios } from "../../../compartido/js/formularios.js";

import { configurarMostrarContrasenas } from "../../../compartido/js/mostrar-contrasena.js";

document.body.dataset.theme = localStorage.getItem("temaLaMesa") || "light";
configurarFormularios();

configurarMostrarContrasenas();
