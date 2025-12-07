const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch'); 

const app = express();
app.use(express.json());
app.use(cors());

const port = 3000;

const SECRET_KEY = "6LdDaBMsAAAAAI6D8KB06kV_YFkiE3k9V17MVIqp";

app.get('/', (req, res) => {
  res.send('API reCAPTCHA funcionando correctamente!');
});

app.post('/captcha', async (req, res) => {
  const { captcha, nombre, telefono, correo, direccion } = req.body;

  // 📌 Mostrar datos recibidos SIEMPRE
  console.log("📩 Datos recibidos del front:");
  console.log({ captcha, nombre, telefono, correo, direccion });

  if (!captcha) {
    return res.status(400).json({
      status: false,
      mensaje: "⚠️ Falta el token de reCAPTCHA"
    });
  }

  try {
    const googleResponse = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=utf-8"
        },
        body: `secret=${SECRET_KEY}&response=${captcha}`
      }
    );

    const data = await googleResponse.json();

    console.log("🔍 Validación Google:");
    console.log(data);

    // 📌 Aunque no valide → mostramos información para el profe
    if (!data.success) {
      return res.status(200).json({
        status: true,
        mensaje: "⚠ reCAPTCHA NO válido, pero se muestran datos (práctica)",
        datos: { nombre, telefono, correo, direccion, captcha },
        verificacion_google: data
      });
    }

    // ✔ Si valida → igual mostramos todo
    return res.status(200).json({
      status: true,
      mensaje: `✔ Registro válido y seguro para: ${nombre}`,
      datos: { nombre, telefono, correo, direccion, captcha },
      verificacion_google: data
    });

  } catch (error) {
    console.error("❌ Error al validar Google:", error);
    res.status(500).json({
      status: false,
      mensaje: "⚠ Error al comunicarse con Google"
    });
  }
});

app.listen(port, () =>
  console.log(`API escuchando en http://localhost:${port}`)
);
