const Servicio = require("../modelos/Servicio.js");
const { OFICIOS } = require("../utils/ListaOficios");
const Trabajador = require('../modelos/Trabajador');

const crearServicio = async (data) => {
    const { titulo, descripcion, trabajadorId } = data;

    if (!titulo) {
        throw new Error("El campo 'titulo' es obligatorio");
    }

    if (!(OFICIOS.includes(titulo))) {
        throw new Error(`oficio no valido`);
    }

    if (!descripcion || descripcion.trim().length < 10) {
        throw new Error("La descripcion debe tener al menos 10 caracteres");
    }

    if (trabajadorId === undefined || trabajadorId === null || trabajadorId === "") {
        throw new Error("El trabajadorId es obligatorio");
    }
    
    if (typeof trabajadorId !== "string" && typeof trabajadorId !== "number") {
        throw new Error("El trabajadorId debe ser un identificador válido");
    }

    const servicio = new Servicio({
        titulo,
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