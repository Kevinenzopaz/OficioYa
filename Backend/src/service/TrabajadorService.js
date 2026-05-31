const Trabajador = require('../modelos/Trabajador')
const Oficio = require('../modelos/Oficio')
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'clave_secreta_para_jwt'; // despues cambiar por variable de entorno

const buscarOficios = async () => {
    const oficios = await Oficio.find();
    return oficios;
}

const crearTrabajador = async (data) => {

    const { nombre, apellido, email, password, oficio } = data;

    if (!nombre || !apellido || !email || !password || !oficio) {
        throw new Error("Todos los campos son obligatorios");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    const oficioDB = await Oficio.findOne({ titulo: oficio.toLowerCase() });
    if (!oficioDB) {
        throw new Error("El oficio no es válido");
    }

    // Validar si el mail ya existe
    const existeEmail = await Trabajador.findOne({ email });
    if (existeEmail) {
        throw new Error("El email ya se encuentra registrado");
    }

    const trabajadorData = { ...data, oficios: [oficio] };
    delete trabajadorData.oficio;
    const trabajador = new Trabajador(trabajadorData);
    const trabajadorGuardado = await trabajador.save();

    const trabajadorResponse = trabajadorGuardado.toObject();
    delete trabajadorResponse.password;

    return trabajadorResponse;
};

const loginTrabajador = async (data) => {
    const { email, password } = data;

    if (!email || !password) {
        throw new Error("Todos los campos son obligatorios");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    const trabajador = await Trabajador.findOne({ email });
    if (!trabajador || password !== trabajador.password) {
        throw new Error("Email o contraseña incorrectos");
    }

    //generar token
    const token = jwt.sign(
        {
            userId: trabajador._id,  // Aca cambie de user a trabajador
            role: trabajador.rol
        },
        SECRET_KEY,
        { expiresIn: "1h" }
    );

    return {
        trabajador: {
            id: trabajador._id,
            email: trabajador.email,
            rol: trabajador.rol
        },
        token: token
    };
};

const obtenerTrabajadorPorId = async (id) => {
    const trabajador = await Trabajador.findById(id);
    if (!trabajador) {
        throw new Error("Trabajador no encontrado");
    }
    const trabajadorResponse = trabajador.toObject();
    delete trabajadorResponse.password;

    // Convertir foto a base64 si existe
    if (trabajadorResponse.fotoPerfil && trabajadorResponse.fotoPerfil.data) {
        const base64 = trabajadorResponse.fotoPerfil.data.toString('base64');
        trabajadorResponse.fotoPerfil = `data:${trabajadorResponse.fotoPerfil.contentType};base64,${base64}`;
    } else {
        trabajadorResponse.fotoPerfil = null;
    }

    return trabajadorResponse;
};

const setPhoto = async (id, file) => {
    const trabajador = await Trabajador.findById(id);
    if (!trabajador) {
        throw new Error("Trabajador no encontrado");
    }

    trabajador.fotoPerfil = {
        data: file.buffer,
        contentType: file.mimetype
    };

    await trabajador.save();

    return { message: 'Foto actualizada correctamente' };
};

const actualizarTrabajador = async (id, data) => {
    const { nombre, apellido, email, oficios } = data;

    if (!nombre || !apellido || !email || !oficios || !Array.isArray(oficios) || oficios.length === 0) {
        throw new Error("Todos los campos son obligatorios y debe seleccionar al menos un oficio");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    const oficiosDB = await Oficio.find({ titulo: { $in: oficios.map(o => o.toLowerCase()) } });
    if (oficiosDB.length !== oficios.length) {
        throw new Error("Uno o más oficios no son válidos");
    }

    const existente = await Trabajador.findOne({ email, _id: { $ne: id } });
    if (existente) {
        throw new Error("El email ya se encuentra registrado por otro usuario");
    }

    const trabajadorActualizado = await Trabajador.findByIdAndUpdate(id, data, { new: true });
    if (!trabajadorActualizado) {
        throw new Error("Trabajador no encontrado");
    }

    const response = trabajadorActualizado.toObject();
    delete response.password;
    return response;
};

const obtenerTrabajadores = async () => {
    const trabajadores = await Trabajador.find().select('-password');
    
    const trabajadoresFormateados = trabajadores.map(trabajador => {
        const t = trabajador.toObject();
        if (t.fotoPerfil && t.fotoPerfil.data) {
            const base64 = t.fotoPerfil.data.toString('base64');
            t.fotoPerfil = `data:${t.fotoPerfil.contentType};base64,${base64}`;
        } else {
            t.fotoPerfil = null;
        }
        return t;
    });

    return trabajadoresFormateados;
};

module.exports = {
    crearTrabajador,
    loginTrabajador,
    obtenerTrabajadorPorId,
    actualizarTrabajador,
    obtenerTrabajadores,
    setPhoto
}