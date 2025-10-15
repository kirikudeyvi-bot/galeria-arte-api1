const express = require('express');
const router = express.Router();
const {
    getAllExhibitions,
    getExhibitionById,
    createExhibition,
    updateExhibition,
    deleteExhibition
} = require('../controllers/exhibitions.controller');

// Rutas para exhibitions
router.get('/', getAllExhibitions);
router.get('/:id', getExhibitionById);
router.post('/', createExhibition);
router.put('/:id', updateExhibition);
router.delete('/:id', deleteExhibition);

module.exports = router;