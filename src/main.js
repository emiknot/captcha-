import "./src/estilos.css";
import { validarYEnviar } from "./src/script.js";

document.querySelector("#app").innerHTML = `
  <form id="form-registro" novalidate>

    <h2>Registro al TESI</h2>

    <label>Nombre completo:</label>
    <input type="text" id="nombre" required />
    <div class="mensaje-error" id="error-nombre"></div>

    <label>Teléfono:</label>
    <input type="tel" id="telefono" required />
    <div class="mensaje-error" id="error-telefono"></div>

    <label>Correo electrónico:</label>
    <input type="email" id="correo" required />
    <div class="mensaje-error" id="error-correo"></div>

    <label>Dirección:</label>
    <input type="text" id="direccion" required />
    <div class="mensaje-error" id="error-direccion"></div>

    <div class="g-recaptcha" data-sitekey="6LdDaBMsAAAAABygIRqv3aF1yOt-YuejFq8AHTGX"></div>

    <button type="submit">Registrar</button>
  </form>
`;

validarYEnviar();
