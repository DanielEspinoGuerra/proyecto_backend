const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const movieSchema = new Schema({
    title: {type:String, require: true, trim: true},
    year: { type: Number, require: true, trim: true },
    director: { type: String, require: true, trim: true },
    genre: [{ type: String, require: true, trim: true }],
},{
    timestamps: true,
})

const Movie = mongoose.model('Movie', movieSchema, 'movies');

module.exports = Movie;