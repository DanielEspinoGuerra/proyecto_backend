require("dotenv").config();
const express = require("express");
const { connectDB } = require("./src/config/db");

// Importar rutas
const movieRoutes = require("./src/api/routes/movie");
const userRoutes = require("./src/api/routes/user");

// Importar middlewares
const notFound = require("./src/middlewares/notFound");
const errorHandler = require("./src/middlewares/errorHandler");

// Importar la función para conectar con cloudinary
const { connectCloudinary } = require("./src/config/cloudinary");

// Puerto de escucha
const PORT = 3000;
// Ejecutar y guardar en la variable app
const app = express();

// Conectar con la bbdd y cloudinary
connectDB();
connectCloudinary();

// Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const router = express.Router();

app.use('/movies', movieRoutes);
app.use('/users', userRoutes);
app.use("/", router);

// Middleware para rutas no encontradas
app.use(notFound);
// Middleware para manejo de errores
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})