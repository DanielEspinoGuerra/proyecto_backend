# 📚 Documentación Detallada de la API

Esta documentación proporciona ejemplos detallados de todas las operaciones disponibles en la API REST de gestión de películas y usuarios.

## 🎯 Información General

- **Base URL**: `http://localhost:3000`
- **Formato de Respuesta**: JSON
- **Autenticación**: JWT Bearer Token

## 🎬 Endpoints de Películas

### 1. Crear Película

**POST** `/movies/create`

Crea una nueva película en la base de datos.

**Request Body:**
```json
{
  "title": "Inception",
  "year": 2010,
  "director": "Christopher Nolan",
  "genre": ["Sci-Fi", "Action", "Thriller"]
}
```

**Response (201 Created):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Inception",
  "year": 2010,
  "director": "Christopher Nolan",
  "genre": ["Sci-Fi", "Action", "Thriller"],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Ejemplo con cURL:**
```bash
curl -X POST http://localhost:3000/movies/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Dark Knight",
    "year": 2008,
    "director": "Christopher Nolan",
    "genre": ["Action", "Drama", "Thriller"]
  }'
```

### 2. Obtener Película por ID

**GET** `/movies/:id`

Obtiene una película específica por su ID.

**Response (200 OK):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Inception",
  "year": 2010,
  "director": "Christopher Nolan",
  "genre": ["Sci-Fi", "Action", "Thriller"],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Película no encontrada"
}
```

**Ejemplo con cURL:**
```bash
curl -X GET http://localhost:3000/movies/64f1a2b3c4d5e6f7g8h9i0j1
```

### 3. Actualizar Película

**PUT** `/movies/:id`

Actualiza una película existente.

**Request Body:**
```json
{
  "title": "Inception (Updated)",
  "year": 2010,
  "director": "Christopher Nolan",
  "genre": ["Sci-Fi", "Action", "Thriller", "Mystery"]
}
```

**Response (200 OK):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Inception (Updated)",
  "year": 2010,
  "director": "Christopher Nolan",
  "genre": ["Sci-Fi", "Action", "Thriller", "Mystery"],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z"
}
```

**Ejemplo con cURL:**
```bash
curl -X PUT http://localhost:3000/movies/64f1a2b3c4d5e6f7g8h9i0j1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Inception (Updated)",
    "genre": ["Sci-Fi", "Action", "Thriller", "Mystery"]
  }'
```

### 4. Eliminar Película

**DELETE** `/movies/:id`

Elimina una película de la base de datos.

**Response (200 OK):**
```json
{
  "message": "Película eliminada"
}
```

**Ejemplo con cURL:**
```bash
curl -X DELETE http://localhost:3000/movies/64f1a2b3c4d5e6f7g8h9i0j1
```

## 👥 Endpoints de Usuarios

### 1. Registrar Usuario

**POST** `/users/register`

Registra un nuevo usuario en el sistema.

**Request Body (multipart/form-data):**
```
name: Juan Pérez
email: juan@example.com
password: password123
image: [archivo opcional]
```

**Response (201 Created):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "$2b$10$hashedPassword...",
  "role": "user",
  "image": "https://res.cloudinary.com/cloud_name/image/upload/v1234567890/image.jpg",
  "favoriteMovies": [],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Response (400 Bad Request) - Usuario ya existe:**
```json
"Este usuario ya existe"
```

**Ejemplo con cURL:**
```bash
curl -X POST http://localhost:3000/users/register \
  -F "name=María García" \
  -F "email=maria@example.com" \
  -F "password=password123" \
  -F "image=@/path/to/profile.jpg"
```

### 2. Login de Usuario

**POST** `/users/login`

Autentica un usuario y devuelve un token JWT.

**Request Body:**
```json
{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjFhMmIzYzRkNWU2ZjdnOGg5aTBqMiIsImVtYWlsIjoianVhbkBleGFtcGxlLmNvbSIsImlhdCI6MTczNjk5NzAwMCwiZXhwIjoxNzM3MDgzNDAwfQ.example",
  "user": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "image": "https://res.cloudinary.com/cloud_name/image/upload/v1234567890/image.jpg",
    "favoriteMovies": []
  }
}
```

**Response (400 Bad Request) - Credenciales incorrectas:**
```json
"Contraseña o usuario incorrectos"
```

**Ejemplo con cURL:**
```bash
curl -X POST http://localhost:3000/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@example.com",
    "password": "password123"
  }'
```

### 3. Obtener Todos los Usuarios (Solo Admin)

**GET** `/users`

Obtiene la lista de todos los usuarios (requiere rol de administrador).

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
[
  {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "image": "https://res.cloudinary.com/cloud_name/image/upload/v1234567890/image.jpg",
    "favoriteMovies": [
      {
        "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
        "title": "Inception",
        "year": 2010,
        "director": "Christopher Nolan",
        "genre": ["Sci-Fi", "Action", "Thriller"]
      }
    ]
  },
  {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j3",
    "name": "María García",
    "email": "maria@example.com",
    "role": "admin",
    "image": null,
    "favoriteMovies": []
  }
]
```

**Response (403 Forbidden) - Sin permisos:**
```json
"No tienes permisos para ver todos los usuarios"
```

**Ejemplo con cURL:**
```bash
curl -X GET http://localhost:3000/users \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 4. Obtener Usuario por ID

**GET** `/users/:id`

Obtiene un usuario específico por su ID.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "role": "user",
  "image": "https://res.cloudinary.com/cloud_name/image/upload/v1234567890/image.jpg",
  "favoriteMovies": [
    {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "title": "Inception",
      "year": 2010,
      "director": "Christopher Nolan",
      "genre": ["Sci-Fi", "Action", "Thriller"]
    }
  ],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Response (403 Forbidden) - Sin permisos:**
```json
"No tienes permisos para ver los datos de este usuario"
```

**Response (404 Not Found):**
```json
{
  "error": "Usuario no encontrado"
}
```

**Ejemplo con cURL:**
```bash
curl -X GET http://localhost:3000/users/64f1a2b3c4d5e6f7g8h9i0j2 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 5. Actualizar Usuario

**PUT** `/users/:id`

Actualiza los datos de un usuario.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body (multipart/form-data):**
```
name: Juan Pérez Actualizado
email: juan.nuevo@example.com
password: nuevaPassword123
image: [archivo opcional]
role: admin (solo si es admin)
```

**Response (200 OK):**
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
  "name": "Juan Pérez Actualizado",
  "email": "juan.nuevo@example.com",
  "role": "user",
  "image": "https://res.cloudinary.com/cloud_name/image/upload/v1234567890/new-image.jpg",
  "favoriteMovies": [],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T12:00:00.000Z"
}
```

**Response (403 Forbidden) - Sin permisos:**
```json
"No tienes permisos para actualizar este usuario"
```

**Ejemplo con cURL:**
```bash
curl -X PUT http://localhost:3000/users/64f1a2b3c4d5e6f7g8h9i0j2 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F "name=Juan Pérez Actualizado" \
  -F "email=juan.nuevo@example.com" \
  -F "image=@/path/to/new-profile.jpg"
```

### 6. Eliminar Usuario

**DELETE** `/users/:id`

Elimina un usuario del sistema.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
"Usuario eliminado"
```

**Response (403 Forbidden) - Sin permisos:**
```json
"No tienes permisos para eliminar este usuario"
```

**Response (404 Not Found):**
```json
"Usuario no encontrado"
```

**Ejemplo con cURL:**
```bash
curl -X DELETE http://localhost:3000/users/64f1a2b3c4d5e6f7g8h9i0j2 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## 🔐 Autenticación y Autorización

### Estructura del Token JWT

El token JWT contiene la siguiente información:
```json
{
  "id": "64f1a2b3c4d5e6f7g8h9i0j2",
  "email": "juan@example.com",
  "iat": 1736997000,
  "exp": 1737083400
}
```

### Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| 200 | OK - Operación exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Error en la solicitud del cliente |
| 401 | Unauthorized - Token inválido o faltante |
| 403 | Forbidden - Sin permisos suficientes |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error interno del servidor |

### Manejo de Errores

Todos los errores siguen un formato consistente:

**Error de Validación:**
```json
{
  "error": "Mensaje de error específico"
}
```

**Error de Autenticación:**
```json
"Unauthorized"
```

**Error de Permisos:**
```json
"No tienes permisos para realizar esta acción"
```

## 📝 Notas Importantes

1. **Contraseñas**: Se encriptan automáticamente con bcrypt antes de guardarse
2. **Imágenes**: Se almacenan en Cloudinary y se devuelve la URL
3. **Tokens JWT**: Expiran en 24 horas
4. **Roles**: Solo los administradores pueden cambiar roles de usuarios
5. **Películas Favoritas**: Se eliminan duplicados automáticamente
6. **Validación**: Todos los campos requeridos son validados por Mongoose

---