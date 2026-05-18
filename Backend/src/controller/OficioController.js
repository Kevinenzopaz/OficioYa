const oficioService = require('../service/OficioService');

const obtenerOficios = async (req, res) => {
    try {
        const oficios = await oficioService.getOficios();
        res.status(200).json(oficios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener oficios', error: error.message });
    }
};

const obtenerOficioPorId = async (req, res) => {
    try {
        const oficio = await oficioService.getOficioPorId(req.params.id);
        res.status(200).json(oficio);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const crearOficio = async (req, res) => {
    try {
        const oficio = await oficioService.crearOficio(req.body);
        res.status(201).json(oficio);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const actualizarOficio = async (req, res) => {
    try {
        const oficio = await oficioService.actualizarOficio(req.params.id, req.body);
        res.status(200).json(oficio);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarOficio = async (req, res) => {
    try {
        const result = await oficioService.eliminarOficio(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

module.exports = {
    obtenerOficios,
    obtenerOficioPorId,
    crearOficio,
    actualizarOficio,
    eliminarOficio
};