const Contrato = require('../modelos/Contrato');

const crearContrato = async (data) => {
    const { usuarioId, trabajadorId, servicioTitulo, titulo, descripcion, telefono, ubicacion, fotos } = data; 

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
        ubicacion,
        fotos
    });

    return await nuevoContrato.save();
};

const obtenerContratosPorTrabajador = async (trabajadorId) => {
    const contratos = await Contrato.find({ trabajadorId }).sort({ fechaCreacion: -1 });
    return contratos;
};

const obtenerContratoPorId = async (contratoId) => {
    const contrato = await Contrato.findById(contratoId);
    if (!contrato) throw new Error("Contrato no encontrado");
    return contrato;
};

const actualizarEstadoContrato = async (contratoId, nuevoEstado) => {
    if (!['pendiente', 'aceptado', 'rechazado', 'revision'].includes(nuevoEstado)) {
        throw new Error("Estado inválido");
    }
    const contrato = await Contrato.findByIdAndUpdate(
        contratoId,
        { estado: nuevoEstado },
        { new: true }
    );
    if (!contrato) throw new Error("Contrato no encontrado");
    return contrato;
};

const obtenerContratosPorUsuario = async (usuarioId) => {
    const contratos = await Contrato.find({ usuarioId }).sort({ fechaCreacion: -1 });
    return contratos;
};

module.exports = {
    crearContrato,
    obtenerContratosPorTrabajador,
    obtenerContratoPorId,
    actualizarEstadoContrato,
    obtenerContratosPorUsuario
};