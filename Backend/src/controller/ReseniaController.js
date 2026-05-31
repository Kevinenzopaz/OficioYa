const reseniaService = require('../service/ReseniaService');

const crearResenia = async (req, res) => {

    try {

        console.log(req.body);
        console.log(req.files);

        const fotos = req.files.map(file => ({
            data: file.buffer,
            contentType: file.mimetype
        }));

        const nuevaResenia =
            await reseniaService.crearResenia({

                ...req.body,
                fotos
            });

        res.status(201).json(
            nuevaResenia
        );

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
};

const getReseniasPorTrabajador = async (
    req,
    res
) => {

    try {

        const { id } = req.params;
        console.log(id)
        const resenias =
            await reseniaService
                .obtenerReseniasPorTrabajador(
                    id
                );

        res.status(200).json(resenias);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

const getReseniasPorUsuario = async (
    req,
    res
) => {

    try {

        const { usuarioId } = req.params;

        const resenias =
            await reseniaService
                .obtenerReseniasPorUsuario(
                    usuarioId
                );

        res.status(200).json(resenias);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};
const tieneResenia = async (req, res) => {

    try {

        const { contratoId } = req.params;

        const existe =
            await reseniaService.tieneResenia(
                contratoId
            );

        res.json(existe);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
};

module.exports = {

    crearResenia,
    getReseniasPorTrabajador,
    getReseniasPorUsuario,
    tieneResenia

};