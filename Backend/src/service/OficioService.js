const Oficio = require('../modelos/Oficio');

const getOficios = async () => {
    const oficios = await Oficio.find().sort({ titulo: 1 });
    return oficios;
};

const getOficioPorId = async (id) => {
    const oficio = await Oficio.findById(id);
    if (!oficio) throw new Error('Oficio no encontrado');
    return oficio;
};

const crearOficio = async ({ titulo, imagenUrl }) => {
    if (!titulo) throw new Error("El campo 'titulo' es obligatorio");

    const existente = await Oficio.findOne({ titulo: titulo.toLowerCase().trim() });
    if (existente) throw new Error(`El oficio '${titulo}' ya existe`);

    const oficio = new Oficio({
        titulo: titulo.toLowerCase().trim(),
        imagenUrl: imagenUrl || ''
    });

    return await oficio.save();
};

const actualizarOficio = async (id, datos) => {
    const oficio = await Oficio.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
    if (!oficio) throw new Error('Oficio no encontrado');
    return oficio;
};

const eliminarOficio = async (id) => {
    const oficio = await Oficio.findByIdAndDelete(id);
    if (!oficio) throw new Error('Oficio no encontrado');
    return { mensaje: 'Oficio eliminado correctamente' };
};

module.exports = {
    getOficios,
    getOficioPorId,
    crearOficio,
    actualizarOficio,
    eliminarOficio
};