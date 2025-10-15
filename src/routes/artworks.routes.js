const express = require('express');
const router = express.Router();
const {
    getAllArtworks,
    getArtworkById,
    createArtwork,
    updateArtwork,
    deleteArtwork
} = require('../controllers/artworks.controller');

// Rutas para artworks
router.get('/', getAllArtworks);
router.get('/:id', getArtworkById);
router.post('/', createArtwork);
router.put('/:id', updateArtwork);
router.delete('/:id', deleteArtwork);

module.exports = router;