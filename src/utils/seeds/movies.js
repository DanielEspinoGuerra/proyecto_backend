require("dotenv").config();

const movies = require("../../data/movies");
const Movie = require("../../api/models/Movie");
const mongoose = require("mongoose");

mongoose
  .connect(String(process.env.DB_URL))
  .then(async () => {
	// Buscar todas las películas de nuestra colección
    const allMovies = await Movie.find();
		
	// Si existen películas previamente, dropearemos la colección
    if (allMovies.length) {
      await Movie.collection.drop(); //La función drop borra la colección de las películas
    }
  })
  .catch((err) => console.log(`Error deleting data: ${err}` ))
  .then(async () => {
		// Una vez vaciada la colección de las películas, usaremos el array movies de nuestra carpeta data
		await Movie.insertMany(movies);
	})
  .catch((err) => console.log(`Error creating data: ${err}`))
  .finally(() => mongoose.disconnect());