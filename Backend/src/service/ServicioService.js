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

module.exports = {
    crearServicio,
    obtenerServicios,
    obtenerServiciosPorTrabajador
};