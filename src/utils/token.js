const jwt = require('jsonwebtoken')

// generar token: No hace falta que sepa el id y el email, solo el id
const generateToken = (id, email) => {
   return jwt.sign({ id, email }, process.env.JWT_SECRET, { expiresIn: '1d' })
}


const verifyToken = (token) => {
   return jwt.verify(token, process.env.JWT_SECRET)
}


module.exports = {
  generateToken,
  verifyToken
}