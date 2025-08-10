const Movie = require('../models/Movie');

// Crear una película
const postMovie = async (req, res, next) => {
  try {
    const newMovie = new Movie(req.body);
    const movieSaved = await newMovie.save();
    return res.status(201).json(movieSaved);
  } catch (error) {
    next(error);
  }
};

// Obtener una película
const getMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ error: "Película no encontrada" });
    }
    
    return res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
};

// Actualizar una película
const updateMovie = async (req, res, next) => {
  try {
    const movieUpdated = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });

    return res.status(200).json(movieUpdated);
  } catch (error) {
    next(error);
  }
};

// Eliminar una película
const deleteMovie = async (req, res, next) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Película eliminada" });
  } catch (error) {
    next(error);
  }
};
  
module.exports = { postMovie, getMovie, updateMovie, deleteMovie };
  
  
  