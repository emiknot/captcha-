  // Expresiones regulares
    const expresiones = {
      nombre: /^(?=.{2,60}$)[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '’-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)+$/,
      telefono: /^(?:\+?52\s*)?(?:\(?\d{2,3}\)?[\s.-]?)?\d{3}[\s.-]?\d{3}[\s.-]?\d{4}$/,
      correo: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
      direccion: /^(?=.{5,120}$)[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9#ºª°.,\-\/\s]+$/
    };

    // Referencias a los campos
    const campos = {
      nombre: document.getElementById('nombre'),
      telefono: document.getElementById('telefono'),
      correo: document.getElementById('correo'),
      direccion: document.getElementById('direccion')
    };

    // Función de validación
    function validarCampo(expresion, input, idError) {
      const errorMsg = document.getElementById(idError);
      if (expresion.test(input.value.trim())) {
        input.classList.add('valido');
        input.classList.remove('invalido');
        errorMsg.classList.remove('activo');
        return true;
      } else {
        input.classList.add('invalido');
        input.classList.remove('valido');
        errorMsg.classList.add('activo');
        return false;
      }
    }

    // Validar en tiempo real
    for (let campo in campos) {
      const input = campos[campo];
      input.addEventListener('input', () => validarCampo(expresiones[campo], input, `error-${campo}`));
    }

    // Validar antes de enviar
    const form = document.getElementById('form-registro');
    const mensajeExito = document.getElementById('mensaje-exito');

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Evita enviar el formulario

      let valido = true;
      for (let campo in campos) {
        const input = campos[campo];
        if (!validarCampo(expresiones[campo], input, `error-${campo}`)) {
          valido = false;
        }
      }

      if (valido) {
        mensajeExito.classList.add('activo');
        form.reset();
        // Quita las clases de validación después de enviar
        Object.values(campos).forEach(input => {
          input.classList.remove('valido');
          input.classList.remove('invalido');
        });

        // Oculta el mensaje después de unos segundos
        setTimeout(() => {
          mensajeExito.classList.remove('activo');
        }, 4000);
      } else {
        mensajeExito.classList.remove('activo');
      }
    });