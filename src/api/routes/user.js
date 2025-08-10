const UserRoutes = require('express').Router()
const { registerUser, loginUser, getUsers, getUserById, deleteUser, updateUser } = require('../controllers/user')
const { isAuth } = require('../../middlewares/isAuth')
// Importar el middleware de subida de archivos
const { upload } = require('../../middlewares/file');

// Rutas protegidas por el middleware de autenticación
UserRoutes.get('/', isAuth, getUsers)
UserRoutes.get('/:id', isAuth, getUserById)
UserRoutes.delete('/:id', isAuth, deleteUser)
UserRoutes.put('/:id', isAuth, upload.single('image'), updateUser)

// Rutas no protegidas
UserRoutes.post('/register', upload.single('image'), registerUser)
UserRoutes.post('/login', loginUser)

module.exports = UserRoutes