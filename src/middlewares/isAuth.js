const User = require('../api/models/User')
const { verifyToken } = require('../utils/token')

const isAuth = async (req, res, next) => {
  try {
    // Obtener el token del header: Se quita el Bearer y espacios en blanco y se obtiene el token
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) return res.status(401).json("Unauthoraized")
    // Verificar el token: Se verifica el token y se obtiene el id del usuario
    const decoded = verifyToken(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id)
    // Se elimina la contraseña del usuario para que no se envíe al cliente
    req.user.password = null
    next()
  } catch (error) {
    return res.status(401).json("Unauthoraized")
  }
}

module.exports = { isAuth }