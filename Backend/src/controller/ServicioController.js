
const servicioService = require('../service/ServicioService')

// crear
async function crearServicio(req, res) {
    try {
        const data = req.body;
        const result = await servicioService.crearServicio(data);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function obtenerServicios(req, res) {
    try {
        const result = await servicioService.obtenerServicios();
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

async function obtenerServiciosPorTrabajador(req, res) {
    try {
        const { id } = req.params; 
        const result = await servicioService.obtenerServiciosPorTrabajador(id);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

async function agregarImagenServicio(req, res) {
    try {
        const { id } = req.params;
        const { imageBase64 } = req.body;
        const trabajadorId = req.user.userId;
        const result = await servicioService.agregarImagenServicio(id, trabajadorId, imageBase64);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

async function eliminarImagenServicio(req, res) {
    try {
        const { id } = req.params;
        const { imageIndex } = req.body;
        const trabajadorId = req.user.userId;
        const result = await servicioService.eliminarImagenServicio(id, trabajadorId, imageIndex);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = {
    crearServicio,
    obtenerServicios,
    obtenerServiciosPorTrabajador,
    agregarImagenServicio,
    eliminarImagenServicio
}