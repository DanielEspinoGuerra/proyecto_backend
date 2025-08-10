const { postMovie, getMovie, updateMovie, deleteMovie } = require('../controllers/movie');

const movieRouter = require('express').Router();

movieRouter.post("/create", postMovie);
movieRouter.get("/:id", getMovie);
movieRouter.put("/:id", updateMovie);
movieRouter.delete("/:id", deleteMovie);

module.exports = movieRouter;