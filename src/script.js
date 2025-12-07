document.getElementById("form-registro").addEventListener("submit", async (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre");
    const telefono = document.getElementById("telefono");
    const correo = document.getElementById("correo");
    const direccion = document.getElementById("direccion");

    let valido = true;

    // Validaciones
    if (!/^[A-Za-zÁÉÍÓÚÑñ]+\s+[A-Za-zÁÉÍÓÚÑñ]+(\s+[A-Za-zÁÉÍÓÚÑñ]+)?$/.test(nombre.value)) {
        nombre.classList.add("error");
        valido = false;
    } else nombre.classList.remove("error");

    if (!/^\+?\d{10,13}$/.test(telefono.value)) {
        telefono.classList.add("error");
        valido = false;
    } else telefono.classList.remove("error");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value)) {
        correo.classList.add("error");
        valido = false;
    } else correo.classList.remove("error");

    if (direccion.value.trim().length < 5) {
        direccion.classList.add("error");
        valido = false;
    } else direccion.classList.remove("error");

    if (!valido) {
        alert("⚠️ Corrige los campos marcados en rojo");
        return;
    }

    // Token CAPTCHA
    const token = grecaptcha.getResponse();
    if (!token) {
        alert("⚠️ Primero valida el reCAPTCHA");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/captcha", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                captcha: token,
                nombre: nombre.value,
                telefono: telefono.value,
                correo: correo.value,
                direccion: direccion.value
            })
        });

        const data = await response.json();
        console.log("📌 Respuesta del servidor:", data);

        alert(data.mensaje);

        grecaptcha.reset(); // limpia el captcha

    } catch (error) {
        console.error(error);
        alert("❌ Error al conectar con backend");
    }
});
