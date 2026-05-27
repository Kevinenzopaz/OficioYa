const contratoService = require('../service/ContratoService');

async function crearContrato(req, res) {
    try {
        const usuarioId = req.user.userId; 
        const data = { ...req.body, usuarioId };
        
        const result = await contratoService.crearContrato(data);
        res.status(201).json({
            message: "Solicitud de contratación enviada correctamente",
            contrato: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

async function obtenerContratosTrabajador(req, res) {
    try {
        const trabajadorId = req.user.userId;
        const result = await contratoService.obtenerContratosPorTrabajador(trabajadorId);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

async function obtenerContratoPorId(req, res) {
    try {
        const { id } = req.params;
        const result = await contratoService.obtenerContratoPorId(id);
        res.status(200).json(result);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}

async function actualizarEstadoContrato(req, res) {
    try {
        const {id} = req.params;
        const { estado } = req.body;
        const result = await contratoService.actualizarEstadoContrato(id, estado);
        res.status(200).json({
            message: "Contrato actualizado correctamente",
            contrato: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function obtenerContratosUsuario(req, res) {
    try {
        const usuarioId = req.user.userId;
        const result = await contratoService.obtenerContratosPorUsuario(usuarioId);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = {
    crearContrato,
    obtenerContratosTrabajador,
    obtenerContratoPorId,
    actualizarEstadoContrato,
    obtenerContratosUsuario
};