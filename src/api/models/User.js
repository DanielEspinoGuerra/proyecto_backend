const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true, unique: true},
    password: {
      type: String,
      trim: true,
      required: true,
      minlength: [8, 'Password 8 characters minimum'],
    },
    role: { type: String, enum: ['admin', 'user'], default: 'user'},
    image: { type: String, trim: true, required: false},
    favoriteMovies: [{ type: mongoose.Types.ObjectId, ref: 'Movie'}]
  },
  {
    timestamps: true,
  }
)

// Función para eliminar duplicados de favoriteMovies
function removeDuplicateMovies(moviesArray) {
  if (!moviesArray || moviesArray.length === 0) {
    return moviesArray
  }
  
  // Crear un array temporal para almacenar IDs únicos
  const uniqueIds = []
  
  // Recorrer cada ID en favoriteMovies
  for (let i = 0; i < moviesArray.length; i++) {
    const currentId = moviesArray[i].toString()
    
    // Verificar si este ID ya existe en nuestro array temporal
    let isDuplicate = false
    for (let j = 0; j < uniqueIds.length; j++) {
      if (uniqueIds[j] === currentId) {
        isDuplicate = true
        break
      }
    }
    
    // Si no es duplicado, agregarlo al array temporal
    if (!isDuplicate) {
      uniqueIds.push(currentId)
    }
  }
  
  return uniqueIds
}

// encriptar la contraseña antes de guardarla
userSchema.pre('save', function (next) {
    this.password = bcrypt.hashSync(this.password, 10)
    next()
})

// Middleware para eliminar duplicados de favoriteMovies antes de guardar
userSchema.pre('save', function (next) {
  this.favoriteMovies = removeDuplicateMovies(this.favoriteMovies)
  next()
})

// Middleware para eliminar duplicados antes de actualizar
userSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate()
  if (update.favoriteMovies && Array.isArray(update.favoriteMovies)) {
    update.favoriteMovies = removeDuplicateMovies(update.favoriteMovies)
  }
  next()
})

const User = mongoose.model('users', userSchema)
module.exports = User