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

const obtenerContratosPorEstado = async (usuarioId, estado) => {
     console.log(typeof usuarioId);
    console.log(usuarioId);

    console.log(typeof estado);
    console.log(estado);
   const contratos = await Contrato.find({
    usuarioId: String(usuarioId).trim(),
     estado: estado.trim()
});

console.log(contratos);

    return contratos;
};
const obtenerContratosPendientes = async (usuarioId) => {
    return await obtenerContratosPorEstado(usuarioId, 'pendiente');
};

const obtenerContratosRechazados = async (usuarioId) => {
    return await obtenerContratosPorEstado(usuarioId, 'rechazado');
};

const obtenerContratosRevision = async (usuarioId) => {
    return await obtenerContratosPorEstado(usuarioId, 'revision');
};

const obtenerContratosAceptados = async (usuarioId) => {
    return await obtenerContratosPorEstado(usuarioId, 'aceptado');
};

module.exports = {
    crearContrato,
    obtenerContratosPorTrabajador,
    obtenerContratoPorId,
    actualizarEstadoContrato,
    obtenerContratosPorUsuario,
    obtenerContratosPendientes,
    obtenerContratosRechazados,
    obtenerContratosRevision,
    obtenerContratosAceptados
};