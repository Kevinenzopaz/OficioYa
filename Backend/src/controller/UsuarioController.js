const usuarioService = require('../service/UsuarioService');

async function crearUsuario(req, res) {
    try {
        const data = req.body;
        const result = await usuarioService.crearUsuario(data);

        res.status(201).json({
            message: "Registro exitoso",
            usuario: result
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function loginUsuario(req, res) {
    try {
        const data = req.body;
        const result = await usuarioService.loginUsuario(data);
        res.status(200).json({
            message: "Login exitoso",
            usuario: result.usuario,
            token: result.token
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = {
    crearUsuario,
    loginUsuario
};