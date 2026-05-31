const trabajadorService = require('../service/trabajadorService');

// crear
async function crearTrabajador(req, res) {
    try {
        const data = req.body;
        const result = await trabajadorService.crearTrabajador(data);
        res.status(201).json({
            message: "Registro exitoso",
            usuario: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function loginTrabajador(req, res) {
    try {
        const data = req.body;
        const result = await trabajadorService.loginTrabajador(data);
        res.status(200).json({
            message: "Login exitoso",
            usuario: result.trabajador,
            token: result.token
        });
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
};

async function actualizarTrabajador(req, res) {
    try {
        const { id } = req.params;
        const data = req.body;
        const result = await trabajadorService.actualizarTrabajador(id, data);
        res.status(200).json({
            message: "Trabajador actualizado exitosamente",
            usuario: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function getCurrentTrabajador(req, res) {
    try {
        const trabajadorId = req.user.userId;
        const result = await trabajadorService.obtenerTrabajadorPorId(trabajadorId);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
async function obtenerTrabajador(req, res) {
    try {
        const { id } = req.params;
        const result = await trabajadorService.obtenerTrabajadorPorId(id);
        res.status(200).json(result);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}

async function obtenerTrabajadores(req, res) {
    try {
        const result = await trabajadorService.obtenerTrabajadores();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function setPhoto(req, res) {
    try {
        const { id } = req.params;

        if (!req.file) {
            return res.status(400).json({ error: 'No se recibió ninguna imagen' });
        }

        const result = await trabajadorService.setPhoto(id, req.file);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}


module.exports = {
    crearTrabajador,
    loginTrabajador,
    getCurrentTrabajador,
    actualizarTrabajador,
    obtenerTrabajador,
    obtenerTrabajadores,
    setPhoto,
     
};