const { artists } = require('../data/artworksData');

// GET - Obtener todos los artistas
const getAllArtists = (req, res) => {
    try {
        const { name, page = 1, limit = 10 } = req.query;
        let filteredArtists = [...artists];

        // Filtrado por nombre si se proporciona
        if (name) {
            filteredArtists = filteredArtists.filter(artist => 
                artist.name.toLowerCase().includes(name.toLowerCase())
            );
        }

        // Paginación
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedArtists = filteredArtists.slice(startIndex, endIndex);

        res.status(200).json({
            data: paginatedArtists,
            total: filteredArtists.length,
            page: parseInt(page),
            totalPages: Math.ceil(filteredArtists.length / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los artistas' });
    }
};

// GET - Obtener artista por ID
const getArtistById = (req, res) => {
    try {
        const { id } = req.params;
        const artist = artists.find(a => a.id === parseInt(id));
        
        if (!artist) {
            return res.status(404).json({ message: 'Artista no encontrado' });
        }

        res.status(200).json(artist);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el artista' });
    }
};

// POST - Crear nuevo artista
const createArtist = (req, res) => {
    try {
        const { name, nationality, biography, style } = req.body;

        // Validación de campos requeridos
        if (!name || !nationality || !biography || !style) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        const newArtist = {
            id: artists.length + 1,
            name,
            nationality,
            biography,
            style
        };

        artists.push(newArtist);
        res.status(201).json(newArtist);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el artista' });
    }
};

// PUT - Actualizar artista
const updateArtist = (req, res) => {
    try {
        const { id } = req.params;
        const { name, nationality, biography, style } = req.body;

        const artistIndex = artists.findIndex(a => a.id === parseInt(id));

        if (artistIndex === -1) {
            return res.status(404).json({ message: 'Artista no encontrado' });
        }

        // Validación de campos requeridos
        if (!name || !nationality || !biography || !style) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        artists[artistIndex] = {
            ...artists[artistIndex],
            name,
            nationality,
            biography,
            style
        };

        res.status(200).json(artists[artistIndex]);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el artista' });
    }
};

// DELETE - Eliminar artista
const deleteArtist = (req, res) => {
    try {
        const { id } = req.params;
        const artistIndex = artists.findIndex(a => a.id === parseInt(id));

        if (artistIndex === -1) {
            return res.status(404).json({ message: 'Artista no encontrado' });
        }

        artists.splice(artistIndex, 1);
        res.status(200).json({ message: 'Artista eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el artista' });
    }
};

module.exports = {
    getAllArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
};