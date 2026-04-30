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

const login = async (req, res) => {
    try {
        const result = await trabajadorService.login(req.body);
        res.json(result);
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
};
module.exports = {
    crearTrabajador,
    login,
};