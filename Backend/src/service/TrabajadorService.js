const Trabajador =require('../modelos/Trabajador')


const crearTrabajador = async (data) => {
    console.log("DATA RECIBIDA:", data);

    const trabajador = new Trabajador(data);

    console.log("ANTES DE GUARDAR");

    const result = await trabajador.save();

    console.log("GUARDADO:", result);

    return result;
};

module.exports={
    crearTrabajador
}