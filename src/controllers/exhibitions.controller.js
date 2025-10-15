const { exhibitions } = require('../data/artworksData');

// GET - Obtener todas las exhibiciones
const getAllExhibitions = (req, res) => {
    try {
        const { name, page = 1, limit = 10 } = req.query;
        let filteredExhibitions = [...exhibitions];

        // Filtrado por nombre si se proporciona
        if (name) {
            filteredExhibitions = filteredExhibitions.filter(exhibition =>
                exhibition.name.toLowerCase().includes(name.toLowerCase())
            );
        }

        // Paginación
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedExhibitions = filteredExhibitions.slice(startIndex, endIndex);

        res.status(200).json({
            data: paginatedExhibitions,
            total: filteredExhibitions.length,
            page: parseInt(page),
            totalPages: Math.ceil(filteredExhibitions.length / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las exhibiciones' });
    }
};

// GET - Obtener exhibición por ID
const getExhibitionById = (req, res) => {
    try {
        const { id } = req.params;
        const exhibition = exhibitions.find(e => e.id === parseInt(id));

        if (!exhibition) {
            return res.status(404).json({ message: 'Exhibición no encontrada' });
        }

        res.status(200).json(exhibition);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener la exhibición' });
    }
};

// POST - Crear nueva exhibición
const createExhibition = (req, res) => {
    try {
        const { name, artworkIds, startDate, endDate } = req.body;

        // Validación de campos requeridos
        if (!name || !artworkIds || !startDate || !endDate) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        // Validar formato de fechas
        const startDateObj = new Date(startDate);
        const endDateObj = new Date(endDate);

        if (isNaN(startDateObj.getTime()) || isNaN(endDateObj.getTime())) {
            return res.status(400).json({ message: 'Formato de fecha inválido. Use YYYY-MM-DD' });
        }

        // Validar que la fecha de inicio sea anterior a la fecha de fin
        if (startDateObj >= endDateObj) {
            return res.status(400).json({ message: 'La fecha de inicio debe ser anterior a la fecha de fin' });
        }

        const newExhibition = {
            id: exhibitions.length + 1,
            name,
            artworkIds,
            startDate,
            endDate
        };

        exhibitions.push(newExhibition);
        res.status(201).json(newExhibition);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la exhibición' });
    }
};

// PUT - Actualizar exhibición
const updateExhibition = (req, res) => {
    try {
        const { id } = req.params;
        const { name, artworkIds, startDate, endDate } = req.body;

        const exhibitionIndex = exhibitions.findIndex(e => e.id === parseInt(id));

        if (exhibitionIndex === -1) {
            return res.status(404).json({ message: 'Exhibición no encontrada' });
        }

        // Validación de campos requeridos
        if (!name || !artworkIds || !startDate || !endDate) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        exhibitions[exhibitionIndex] = {
            ...exhibitions[exhibitionIndex],
            name,
            artworkIds,
            startDate,
            endDate
        };

        res.status(200).json(exhibitions[exhibitionIndex]);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la exhibición' });
    }
};

// DELETE - Eliminar exhibición
const deleteExhibition = (req, res) => {
    try {
        const { id } = req.params;
        const exhibitionIndex = exhibitions.findIndex(e => e.id === parseInt(id));

        if (exhibitionIndex === -1) {
            return res.status(404).json({ message: 'Exhibición no encontrada' });
        }

        exhibitions.splice(exhibitionIndex, 1);
        res.status(200).json({ message: 'Exhibición eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la exhibición' });
    }
};

module.exports = {
    getAllExhibitions,
    getExhibitionById,
    createExhibition,
    updateExhibition,
    deleteExhibition
};