const Servicio = require("../modelos/Servicio.js");
const { OFICIOS } = require("../utils/ListaOficios");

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

    if (trabajadorId === undefined || typeof trabajadorId !== "number") {
        throw new Error("El trabajadorId debe ser un número válido");
    }


    const servicio = new Servicio({
        titulo,
        descripcion,
        trabajadorId
    });

    const result = await servicio.save();
    return result;
};

module.exports = {
    crearServicio
};