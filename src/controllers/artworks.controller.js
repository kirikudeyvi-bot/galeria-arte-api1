const { artworks } = require('../data/artworksData');

// GET - Obtener todas las obras de arte
const getAllArtworks = (req, res) => {
    try {
        const { title, artist, medium, year, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
        let filteredArtworks = [...artworks];

        // Filtrado por título
        if (title) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.title.toLowerCase().includes(title.toLowerCase())
            );
        }

        // Filtrado por artista
        if (artist) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.artist.toLowerCase().includes(artist.toLowerCase())
            );
        }

        // Filtrado por medio
        if (medium) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.medium.toLowerCase().includes(medium.toLowerCase())
            );
        }

        // Filtrado por año
        if (year) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.year === year
            );
        }

        // Filtrado por rango de precios
        if (minPrice) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.price >= parseFloat(minPrice)
            );
        }

        if (maxPrice) {
            filteredArtworks = filteredArtworks.filter(artwork =>
                artwork.price <= parseFloat(maxPrice)
            );
        }

        // Paginación
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedArtworks = filteredArtworks.slice(startIndex, endIndex);

        res.status(200).json({
            data: paginatedArtworks,
            total: filteredArtworks.length,
            page: parseInt(page),
            totalPages: Math.ceil(filteredArtworks.length / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las obras de arte' });
    }
};

// GET - Obtener artwork por ID
const getArtworkById = (req, res) => {
    try {
        const { id } = req.params;
        const artwork = artworks.find(a => a.id === parseInt(id));

        if (!artwork) {
            return res.status(404).json({ message: 'Obra de arte no encontrada' });
        }

        res.status(200).json(artwork);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la obra de arte' });
    }
};

// POST - Crear nuevo artwork
const createArtwork = (req, res) => {
    try {
        const { title, artist, medium, price, year } = req.body;

        // Validación de campos requeridos
        if (!title || !artist || !medium || !price || !year) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        const newArtwork = {
            id: artworks.length + 1,
            title,
            artist,
            medium,
            price: parseFloat(price),
            year
        };

        artworks.push(newArtwork);
        res.status(201).json(newArtwork);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la obra de arte' });
    }
};

// PUT - Actualizar artwork
const updateArtwork = (req, res) => {
    try {
        const { id } = req.params;
        const { title, artist, medium, price, year } = req.body;

        const artworkIndex = artworks.findIndex(a => a.id === parseInt(id));

        if (artworkIndex === -1) {
            return res.status(404).json({ message: 'Obra de arte no encontrada' });
        }

        // Validación de campos requeridos
        if (!title || !artist || !medium || !price || !year) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        artworks[artworkIndex] = {
            ...artworks[artworkIndex],
            title,
            artist,
            medium,
            price: parseFloat(price),
            year
        };

        res.status(200).json(artworks[artworkIndex]);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la obra de arte' });
    }
};

// DELETE - Eliminar artwork
const deleteArtwork = (req, res) => {
    try {
        const { id } = req.params;
        const artworkIndex = artworks.findIndex(a => a.id === parseInt(id));

        if (artworkIndex === -1) {
            return res.status(404).json({ message: 'Obra de arte no encontrada' });
        }

        artworks.splice(artworkIndex, 1);
        res.status(200).json({ message: 'Obra de arte eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la obra de arte' });
    }
};

module.exports = {
    getAllArtworks,
    getArtworkById,
    createArtwork,
    updateArtwork,
    deleteArtwork
};