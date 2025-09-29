// importar express
const express = require("express");
const mongoose = require("mongoose"); // <-- para leer estado de conexión

// crear un enrutador (router) para manejar las rutas de la aplicación
const router = express.Router();

// mapa de estados de mongoose
const states = { 
  0: "disconnected", 
  1: "connected", 
  2: "connecting", 
  3: "disconnecting" 
};

// ruta de prueba (health check)
// cuando un cliente haga GET en /health
// se responde con un json indicando que el servicio está activo
// health check con estado de BD
router.get("/health", (req, res) => {
  res.json({
    ok: true,
    service: process.env.APP_NAME || "API Catalogo",
    db: states[mongoose.connection.readyState] // "connected", etc.
  });
});

// exportar el router para que pueda ser usado en server.js
module.exports = router;