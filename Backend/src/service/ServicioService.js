const Servicio = require("../modelos/Servicio.js");

const Trabajador = require('../modelos/Trabajador');

const crearServicio = async (data) => {
    const { titulo, oficio, descripcion, trabajadorId } = data;

    if (!titulo || !oficio) {
        throw new Error("Los campos 'titulo' y 'oficio' son obligatorios");
    }

    if (trabajadorId === undefined || trabajadorId === null || trabajadorId === "") {
        throw new Error("El trabajadorId es obligatorio");
    }

    if (typeof trabajadorId !== "string" && typeof trabajadorId !== "number") {
        throw new Error("El trabajadorId debe ser un identificador válido");
    }

    const trabajador = await Trabajador.findById(trabajadorId);
    if (!trabajador) {
        throw new Error("El trabajador no existe");
    }

    if (!trabajador.oficios || !trabajador.oficios.includes(oficio.toLowerCase())) {
        throw new Error("El trabajador no tiene registrado este oficio para publicar un servicio");
    }

    if (!descripcion || descripcion.trim().length < 10) {
        throw new Error("La descripcion debe tener al menos 10 caracteres");
    }

    const servicio = new Servicio({
        titulo,
        oficio,
        descripcion,
        trabajadorId: String(trabajadorId)
    });

    const result = await servicio.save();
    return result;
};

const obtenerServicios = async () => {
    try {
        const servicios = await Servicio.find();

        const serviciosConTrabajador = await Promise.all(servicios.map(async (servicio) => {
            const trabajador = await Trabajador.findById(servicio.trabajadorId);

            return {
                ...servicio.toObject(),
                trabajador: trabajador ? {
                    nombre: trabajador.nombre,
                    apellido: trabajador.apellido,
                    oficio: trabajador.oficio
                } : null
            };
        }));

        return serviciosConTrabajador;
    } catch (error) {
        throw new Error("Error al obtener servicios");
    }
}

const obtenerServiciosPorTrabajador = async (trabajadorId) => {
    try {
        const servicios = await Servicio.find({ trabajadorId: trabajadorId });
        return servicios;
    } catch (error) {
        throw new Error("Error al obtener los servicios del trabajador");
    }
}

const agregarImagenServicio = async (servicioId, trabajadorId, imageBase64) => {
    const servicio = await Servicio.findById(servicioId);
    if (!servicio) {
        throw new Error("Servicio no encontrado");
    }

    if (servicio.trabajadorId !== trabajadorId) {
        throw new Error("No tenés permiso para modificar este servicio");
    }

    if (!imageBase64 || typeof imageBase64 !== 'string') {
        throw new Error("La imagen es requerida");
    }

    servicio.images.push(imageBase64);
    await servicio.save();
    return servicio;
};

const eliminarImagenServicio = async (servicioId, trabajadorId, imageIndex) => {
    const servicio = await Servicio.findById(servicioId);
    if (!servicio) {
        throw new Error("Servicio no encontrado");
    }

    if (servicio.trabajadorId !== trabajadorId) {
        throw new Error("No tenés permiso para modificar este servicio");
    }

    if (imageIndex < 0 || imageIndex >= servicio.images.length) {
        throw new Error("Índice de imagen inválido");
    }

    servicio.images.splice(imageIndex, 1);
    await servicio.save();
    return servicio;
};

module.exports = {
    crearServicio,
    obtenerServicios,
    obtenerServiciosPorTrabajador,
    agregarImagenServicio,
    eliminarImagenServicio
};