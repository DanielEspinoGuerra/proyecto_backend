const User = require('../models/User')
const bcrypt = require('bcrypt')
const { generateToken } = require('../../utils/token')
const { deleteImgCloudinary } = require('../../utils/deleteFile')

// Registrar un usuario
async function registerUser(req, res, next) {
  try {
    const user = new User(req.body)
    
    // Forzar que el rol sea "user" al registrar
    user.role = 'user'
    
    // Comprobar si el usuario ya existe
    const userExist = await User.findOne({ email: user.email })
    if (userExist) {
        return res.status(400).json("Este usuario ya existe");
    }

    // Si se ha subido una imagen, se guarda en la base de datos
    if(req.file) {
      user.image = req.file.path
    }

    const userDB = await user.save()
    return res.status(201).json(userDB)
  } catch (error) {
    console.log(req.body)
    next(error)
  }
}

// Login de un usuario
async function loginUser(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return res.status(400).json("Contraseña o usuario incorrectos")
    }
    if (bcrypt.compareSync(req.body.password, user.password)) {
      const token = generateToken(user._id, user.email)
      return res.status(200).json({token, user})
    } else {
      res.status(400).json("Contraseña o usuario incorrectos") 
    }
  } catch (error) {
    next(error)
  }
}

// Obtener todos los usuarios
const getUsers = async (req, res, next) => {
  try {
    const currentUser = req.user

    // Si el usuario no es admin, no puede ver todos los usuarios
    if(currentUser.role !== "admin") {
      return res.status(403).json("No tienes permisos para ver todos los usuarios")
    }
    const users = await User.find().populate("favoriteMovies")
    return res.status(200).json(users)
  } catch (error) {
    next(error)
  }
}

// Obtener un usuario
const getUserById = async (req, res, next) => {
  try {
    // populate("favoriteMovies"): método que se utiliza para obtener los datos de las películas favoritas del usuario
    const user = await User.findById(req.params.id).populate("favoriteMovies");
    const currentUser = req.user

    // Si el usuario no es admin, no puede ver los datos de otro usuario
    if(currentUser.role !== "admin" && currentUser._id.toString() !== req.params.id) {
      return res.status(403).json("No tienes permisos para ver los datos de este usuario")
    }
    
    // Verificar si el usuario existe
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    return res.status(200).json(user);
  } catch (error) {
    next(error)
  }
}

// Eliminar un usuario
const deleteUser = async (req, res, next) => {
  try {
    const userIdToDelete = req.params.id
    const currentUser = req.user

    // Verificar si el usuario existe
    const userToDelete = await User.findById(userIdToDelete)
    if (!userToDelete) {
      return res.status(404).json("Usuario no encontrado")
    }

    // Verificar permisos: el usuario puede eliminar su propio perfil o ser admin
    if (currentUser._id.toString() !== userIdToDelete && currentUser.role !== 'admin') {
      return res.status(403).json("No tienes permisos para eliminar este usuario")
    }

    await User.findByIdAndDelete(userIdToDelete)

    // Eliminar la imagen del usuario
    if(userToDelete.image) {
      deleteImgCloudinary(userToDelete.image)
    }

    return res.status(200).json("Usuario eliminado")
  } catch (error) {
    next(error)
  }
}

// Actualizar un usuario
const updateUser = async (req, res, next) => {
  try {
    const userIdToUpdate = req.params.id
    const currentUser = req.user
    const updateData = { ...req.body }

    // Verificar si el usuario existe
    const userToUpdate = await User.findById(userIdToUpdate)
    if (!userToUpdate) {
      return res.status(404).json("Usuario no encontrado")
    }

    // Verificar permisos
    if (currentUser.role !== 'admin' && currentUser._id.toString() !== userIdToUpdate) {
      return res.status(403).json("No tienes permisos para actualizar este usuario")
    }

    // Si el usuario no es admin, no puede actualizar el rol
    if (currentUser.role !== 'admin' && updateData.role) {
      delete updateData.role
    }

    // Si el usuario no es admin, no puede actualizar otros usuarios
    if (currentUser.role !== 'admin' && currentUser._id.toString() !== userIdToUpdate) {
      return res.status(403).json("Solo puedes actualizar tu propio perfil")
    }

    // Si se ha subido una nueva imagen, eliminar la anterior
    if (req.file) {
      if(userToUpdate.image) {
        deleteImgCloudinary(userToUpdate.image)
      }
      updateData.image = req.file.path
    }

    //new: true: devuelve el usuario actualizado
    const user = await User.findByIdAndUpdate(userIdToUpdate, updateData, { new: true }).populate("favoriteMovies")
    return res.status(200).json(user)
  } catch (error) {
    next(error)
  }
}

module.exports = { registerUser, loginUser, getUsers, getUserById, deleteUser, updateUser }