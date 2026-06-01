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
async function obtenerUsuario(req, res) {

    try {

        const { id } = req.params;

        const usuario = await usuarioService.obtenerUsuario(id);

        res.status(200).json(usuario);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
}


async function setPhoto(req, res) {

    try {

        const { id } = req.params;

        if (!req.file) {
            return res.status(400).json({ error: 'No se recibió ninguna imagen' });
        }

        const usuarioActualizado =
            await usuarioService.setPhoto(
                id,
                req.file
            );

        res.status(200).json(usuarioActualizado);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
}
async function actualizarUsuario(req, res) {
    try {
        const { id } = req.params;
        const datos = req.body;
        const usuario = await usuarioService.actualizarUsuario(id, datos);
        res.status(200).json(usuario);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
module.exports = {
    crearUsuario,
    loginUsuario,
    obtenerUsuario,
    setPhoto,
    actualizarUsuario
};