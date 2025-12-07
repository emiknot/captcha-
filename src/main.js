import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `

  <form action="?" method="POST" class="form" novalidate id="form-registro">
    <h2>Registro al TESI</h2>

    <!-- NOMBRE -->
    <label for="nombre">Nombre completo:</label>
    <input type="text" id="nombre" name="nombre" placeholder="Ej. Juan Pérez López" required>
    <div class="mensaje-error" id="error-nombre">Debe ingresar al menos dos palabras válidas (solo letras y espacios).</div>

    <!-- TELÉFONO -->
    <label for="telefono">Teléfono:</label>
    <input type="tel" id="telefono" name="telefono" placeholder="Ej. +52 55 1234 5678" required>
    <div class="mensaje-error" id="error-telefono">Número no válido. Ejemplo: 5512345678 o +52 55 1234 5678.</div>

    <!-- CORREO -->
    <label for="correo">Correo electrónico:</label>
    <input type="email" id="correo" name="correo" placeholder="Ej. usuario@ejemplo.com" required>
    <div class="mensaje-error" id="error-correo">Correo no válido. Ejemplo: usuario@ejemplo.com</div>

    <!-- DIRECCIÓN -->
    <label for="direccion">Dirección:</label>
    <input type="text" id="direccion" name="direccion" placeholder="Ej. Calle 10 #123, Col. Centro" required>
    <div class="mensaje-error" id="error-direccion">Debe tener entre 5 y 120 caracteres. Puede incluir letras, números y símbolos (#, ., ,, -, /, °).</div>

    <div class="g-recaptcha" data-sitekey="6LejlggsAAAAAAWMfcQa5IoTAyxJWPI42Ji5kd2x"></div>

    <button type="submit">Registrar</button>
    <div class="mensaje-exito" id="mensaje-exito">✅ Registro exitoso. ¡Gracias por registrarte!</div>
  </form>

  <script type="text/javascript">
    var onloadCallback = function() {
      alert("grecaptcha is ready!");
    };
  </script>
  <script src="https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit"
    async defer>
  </script>
  <script src="script.js"> </script>
`

setupCounter(document.querySelector('#counter'))
