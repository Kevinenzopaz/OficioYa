const Contrato = require('../modelos/Contrato');

const crearContrato = async (data) => {
    const { usuarioId, trabajadorId, servicioTitulo, titulo, descripcion, telefono, ubicacion } = data;

    if (!usuarioId || !trabajadorId || !titulo || !descripcion || !telefono || !ubicacion) {
        throw new Error("Todos los campos del formulario son obligatorios");
    }

    const nuevoContrato = new Contrato({
        usuarioId,
        trabajadorId,
        servicioTitulo,
        titulo,
        descripcion,
        telefono,
        ubicacion
    });

    return await nuevoContrato.save();
};

const obtenerContratosPorTrabajador = async (trabajadorId) => {
    const contratos = await Contrato.find({ trabajadorId }).sort({ fechaCreacion: -1 });
    return contratos;
};

module.exports = {
    crearContrato,
    obtenerContratosPorTrabajador
};