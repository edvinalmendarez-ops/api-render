const express = require("express");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("API funcionando correctamente en Render");
});

app.get("/saludo", (req, res) => {
  res.json({
    mensaje: "Hola desde mi API",
    autor: process.env.AUTOR || "Sin autor"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});