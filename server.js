const express = require('express');
const cors = require('cors');
const artworksRoutes = require('./src/routes/artworks.routes');
const artistsRoutes = require('./src/routes/artists.routes');
const exhibitionsRoutes = require('./src/routes/exhibitions.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/artworks', artworksRoutes);
app.use('/api/artists', artistsRoutes);
app.use('/api/exhibitions', exhibitionsRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});