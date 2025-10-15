# API REST de Galería de Arte

API REST desarrollada con Express.js para gestionar una galería de arte, permitiendo el manejo de obras de arte, artistas y exhibiciones.

## Características

- CRUD completo para:
  - Obras de Arte
  - Artistas
  - Exhibiciones
- Filtrado avanzado de resultados
- Paginación
- Validación de datos
- Manejo de errores

## Tecnologías Utilizadas

- Node.js
- Express.js
- nodemon (desarrollo)
- cors

## Instalación

1. Clonar el repositorio:
```bash
git clone [URL_DEL_REPOSITORIO]
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor:
```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

## Endpoints

### Obras de Arte (Artworks)

- **GET /api/artworks** - Obtener todas las obras
  - Query params:
    - title: Filtrar por título
    - artist: Filtrar por artista
    - medium: Filtrar por técnica
    - year: Filtrar por año
    - minPrice: Precio mínimo
    - maxPrice: Precio máximo
    - page: Número de página
    - limit: Resultados por página

- **GET /api/artworks/:id** - Obtener una obra específica
- **POST /api/artworks** - Crear nueva obra
- **PUT /api/artworks/:id** - Actualizar obra existente
- **DELETE /api/artworks/:id** - Eliminar obra

### Artistas (Artists)

- **GET /api/artists** - Obtener todos los artistas
- **GET /api/artists/:id** - Obtener un artista específico
- **POST /api/artists** - Crear nuevo artista
- **PUT /api/artists/:id** - Actualizar artista
- **DELETE /api/artists/:id** - Eliminar artista

### Exhibiciones (Exhibitions)

- **GET /api/exhibitions** - Obtener todas las exhibiciones
- **GET /api/exhibitions/:id** - Obtener una exhibición específica
- **POST /api/exhibitions** - Crear nueva exhibición
- **PUT /api/exhibitions/:id** - Actualizar exhibición
- **DELETE /api/exhibitions/:id** - Eliminar exhibición

## Ejemplos de Uso

### Crear una obra de arte

```bash
curl -X POST http://localhost:3000/api/artworks \
-H "Content-Type: application/json" \
-d '{
  "title": "La Noche Estrellada",
  "artist": "Vincent van Gogh",
  "medium": "Óleo sobre lienzo",
  "price": 100000000,
  "year": "1889"
}'
```

### Filtrar obras por precio

```
GET http://localhost:3000/api/artworks?minPrice=50000&maxPrice=200000
```

## Estructura del Proyecto

```
mi-primera-api-express/
├── src/
│   ├── routes/
│   │   ├── artworks.routes.js
│   │   ├── artists.routes.js
│   │   └── exhibitions.routes.js
│   ├── controllers/
│   │   ├── artworks.controller.js
│   │   ├── artists.controller.js
│   │   └── exhibitions.controller.js
│   └── data/
│       └── artworksData.js
├── server.js
└── package.json
```

## Autor

Alex Jhair Obando Zuñiga

## Licencia

ISC