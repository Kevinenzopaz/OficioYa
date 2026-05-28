const Resenia = require('../modelos/Resenia');

const crearResenia = async (data) => {

    const {
        contratoId,
        trabajadorId,
        usuarioId,
        puntaje,
        descripcion,
        fotos
    } = data;

    if (
        !contratoId ||
        !trabajadorId ||
        !usuarioId ||
        !puntaje ||
        !descripcion
    ) {

        throw new Error(
            "Todos los campos son obligatorios"
        );
    }

    if (
        puntaje < 1 ||
        puntaje > 5
    ) {

        throw new Error(
            "El puntaje debe estar entre 1 y 5"
        );
    }

    const nuevaResenia =
        new Resenia({

            contratoId,
            trabajadorId,
            usuarioId,
            descripcion,
            puntaje,
            fotos

        });

    console.log(nuevaResenia);

    return await nuevaResenia.save();
};

const obtenerReseniasPorTrabajador = async (
    trabajadorId
) => {

    const resenias = await Resenia.find({
        trabajadorId: String(trabajadorId).trim()
    }).lean();

    const reseniasConFotos = resenias.map(
        (resenia) => ({

            ...resenia,

            fotos: resenia.fotos.map((foto) => ({

                contentType: foto.contentType,

                data:
                    `data:${foto.contentType};base64,` +
                    foto.data.toString('base64')

            }))

        })
    );

    return reseniasConFotos;
};

const obtenerReseniasPorUsuario = async (
    usuarioId
) => {

    const resenias = await Resenia.find({
        usuarioId: String(usuarioId).trim()
    }).lean();

    const reseniasConFotos = resenias.map(
        (resenia) => ({

            ...resenia,

            fotos: resenia.fotos.map((foto) => ({

                contentType: foto.contentType,

                data:
                    `data:${foto.contentType};base64,` +
                    foto.data.toString('base64')

            }))

        })
    );

    return reseniasConFotos;
};

module.exports = {

    crearResenia,
    obtenerReseniasPorTrabajador,
    obtenerReseniasPorUsuario

};