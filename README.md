# 🎬 API REST - Gestión de Películas y Usuarios

Una API REST completa desarrollada en Node.js con Express y MongoDB para la gestión de películas y usuarios, incluyendo autenticación JWT, subida de imágenes a Cloudinary y sistema de roles.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Modelos de Datos](#-modelos-de-datos)
- [Autenticación](#-autenticación)
- [Scripts Disponibles](#-scripts-disponibles)
- [Documentación API](#-documentación-api)

## ✨ Características

- **Gestión de Películas**: CRUD completo para películas con título, año, director y géneros
- **Sistema de Usuarios**: Registro, login y gestión de perfiles de usuario
- **Autenticación JWT**: Sistema seguro de autenticación con tokens
- **Sistema de Roles**: Roles de administrador y usuario con diferentes permisos
- **Subida de Imágenes**: Integración con Cloudinary para almacenamiento de imágenes
- **Películas Favoritas**: Los usuarios pueden marcar películas como favoritas
- **Validación de Datos**: Validación automática con Mongoose
- **Manejo de Errores**: Middleware centralizado para manejo de errores
- **Base de Datos**: MongoDB con Mongoose ODM

## 🛠 Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web para Node.js
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación con tokens
- **bcrypt** - Encriptación de contraseñas
- **Cloudinary** - Almacenamiento de imágenes en la nube
- **Multer** - Middleware para subida de archivos
- **dotenv** - Variables de entorno

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd proyecto_backend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   #Ya está configurado el .env y subido a la plataforma

4. **Ejecutar el proyecto**
   ```bash
   # Desarrollo
   npm run dev
   ```

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables (ya está subido y configurado realmente a la plataforma):

```env
# Base de datos
DB_URL=mongodb://localhost:27017/nombre_base_datos

# JWT
JWT_SECRET=tu_secreto_jwt_super_seguro

# Cloudinary
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

## 📁 Estructura del Proyecto

```
proyecto_backend/
├── index.js                 # Punto de entrada de la aplicación
├── package.json             # Dependencias y scripts
├── .env                     # Variables de entorno
├── .gitignore              # Archivos ignorados por Git
└── src/
    ├── api/
    │   ├── controllers/     # Controladores de la API
    │   │   ├── movie.js     # Controlador de películas
    │   │   └── user.js      # Controlador de usuarios
    │   ├── models/          # Modelos de Mongoose
    │   │   ├── Movie.js     # Modelo de película
    │   │   └── User.js      # Modelo de usuario
    │   └── routes/          # Rutas de la API
    │       ├── movie.js     # Rutas de películas
    │       └── user.js      # Rutas de usuarios
    ├── config/              # Configuraciones
    │   ├── db.js           # Configuración de MongoDB
    │   └── cloudinary.js   # Configuración de Cloudinary
    ├── data/               # Datos estáticos
    │   └── movies.js       # Datos de películas para seeding
    ├── middlewares/        # Middlewares personalizados
    │   ├── errorHandler.js # Manejo de errores
    │   ├── file.js         # Configuración de Multer
    │   ├── isAuth.js       # Middleware de autenticación
    │   └── notFound.js     # Middleware 404
    └── utils/              # Utilidades
        ├── deleteFile.js   # Eliminación de archivos
        ├── token.js        # Generación y verificación de JWT
        └── seeds/          # Scripts de seeding
            └── movies.js   # Seeding de películas
```

## 🔌 API Endpoints

### Películas

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/movies/create` | Crear una nueva película | No |
| GET | `/movies/:id` | Obtener una película por ID | No |
| PUT | `/movies/:id` | Actualizar una película | No |
| DELETE | `/movies/:id` | Eliminar una película | No |

### Usuarios

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/users/register` | Registrar un nuevo usuario | No |
| POST | `/users/login` | Iniciar sesión | No |
| GET | `/users` | Obtener todos los usuarios | Sí (Admin) |
| GET | `/users/:id` | Obtener usuario por ID | Sí |
| PUT | `/users/:id` | Actualizar usuario | Sí |
| DELETE | `/users/:id` | Eliminar usuario | Sí |

## 📊 Modelos de Datos

### Película (Movie)

```javascript
{
  title: String,        // Título de la película (requerido)
  year: Number,         // Año de lanzamiento (requerido)
  director: String,     // Director (requerido)
  genre: [String],      // Array de géneros (requerido)
  timestamps: true      // createdAt y updatedAt automáticos
}
```

### Usuario (User)

```javascript
{
  name: String,                    // Nombre del usuario (requerido)
  email: String,                   // Email único (requerido)
  password: String,                // Contraseña encriptada (mín. 8 caracteres)
  role: String,                    // Rol: 'admin' o 'user' (default: 'user')
  image: String,                   // URL de la imagen de perfil (opcional)
  favoriteMovies: [ObjectId],      // Array de IDs de películas favoritas
  timestamps: true                 // createdAt y updatedAt automáticos
}
```

## 🔐 Autenticación

### Registro de Usuario

```bash
POST /users/register
Content-Type: multipart/form-data

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "image": [archivo] // opcional
}
```

### Login de Usuario

```bash
POST /users/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user"
  }
}
```

### Uso del Token

Para endpoints protegidos, incluye el token en el header:

```bash
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🎭 Sistema de Roles

### Usuario (user)
- Puede ver y editar su propio perfil
- Puede marcar/desmarcar películas como favoritas
- No puede ver otros usuarios
- No puede eliminar otros usuarios

### Administrador (admin)
- Puede ver todos los usuarios
- Puede editar cualquier usuario
- Puede eliminar cualquier usuario
- Puede cambiar roles de usuarios

## 📜 Scripts Disponibles

```bash
# Iniciar en modo desarrollo (con nodemon)
npm run dev

# Iniciar en modo producción
npm start

# Ejecutar seeding de películas
npm run movies-seed
```