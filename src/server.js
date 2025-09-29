// importar dependencias principales
const express = require("express"); // framework para el servidor
const morgan = require("morgan");   // logger de peticiones http
const cors = require("cors");       // habilitar cors para consumir la api desde otros clientes
require("dotenv").config();         // leer variables de entorno del archivo .env

// Importar conexión a la base de datos
const { connectDB } = require("./config/db");

// importar las rutas
const routes = require("./routes");

const app = express(); // inicializar la aplicación express

// middlewares: funciones que se ejecutan antes de llegar a las rutas
app.use(cors());              // permite llamadas desde otras aplicaciones o dominios
app.use(morgan("dev"));       // muestra en consola cada petición (GET, POST, etc.)
app.use(express.json());      // permite recibir datos en formato json en el body

// registrar las rutas principales
app.use("/", routes);

// Conectar a la base de datos
connectDB();

// definir el puerto desde el archivo .env o usar 3000 por defecto
const PORT = process.env.PORT || 3000;

// levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});