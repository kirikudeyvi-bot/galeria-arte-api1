// Datos de ejemplo para la galería de arte

const artworks = [
    {
        id: 1,
        title: 'La noche estrellada',
        artist: 'Vincent van Gogh',
        medium: 'Óleo sobre lienzo',
        price: 100000000,
        year: '1889'
    },
    {
        id: 2,
        title: 'La persistencia de la memoria',
        artist: 'Salvador Dalí',
        medium: 'Óleo sobre lienzo',
        price: 150000000,
        year: '1931'
    },
    {
        id: 3,
        title: 'El grito',
        artist: 'Edvard Munch',
        medium: 'Óleo y témpera sobre cartón',
        price: 120000000,
        year: '1893'
    }
];

const artists = [
    {
        id: 1,
        name: 'Vincent van Gogh',
        nationality: 'Holandés',
        biography: 'Pintor post-impresionista que influyó enormemente en el arte del siglo XX',
        style: 'Post-impresionismo'
    },
    {
        id: 2,
        name: 'Salvador Dalí',
        nationality: 'Español',
        biography: 'Principal representante del surrealismo',
        style: 'Surrealismo'
    },
    {
        id: 3,
        name: 'Edvard Munch',
        nationality: 'Noruego',
        biography: 'Pintor y grabador, pionero del expresionismo alemán',
        style: 'Expresionismo'
    }
];

const exhibitions = [
    {
        id: 1,
        name: 'Maestros del Impresionismo',
        artworkIds: [1],
        startDate: '2025-11-01',
        endDate: '2025-12-31'
    },
    {
        id: 2,
        name: 'Surrealismo y Más Allá',
        artworkIds: [2],
        startDate: '2025-12-01',
        endDate: '2026-01-31'
    },
    {
        id: 3,
        name: 'Expresiones del Arte Moderno',
        artworkIds: [3],
        startDate: '2026-01-01',
        endDate: '2026-02-28'
    }
];

module.exports = {
    artworks,
    artists,
    exhibitions
};