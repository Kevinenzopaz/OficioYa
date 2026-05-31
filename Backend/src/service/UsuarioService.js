const Usuario = require('../modelos/Usuario')
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'clave_secreta_para_jwt';

const crearUsuario = async (data) => {
    const { nombre, apellido, email, password } = data;

    if (!nombre || !apellido || !email || !password) {
        throw new Error("Todos los campos son obligatorios");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    // Validar si el mail ya existe
    const existeEmail = await Usuario.findOne({ email });
    if (existeEmail) {
        throw new Error("El email ya se encuentra registrado");
    }

    const usuario = new Usuario(data);
    const usuarioGuardado = await usuario.save();

    // Convierto a objeto y elimino el password para no devolverlo en la respuesta
    const usuarioResponse = usuarioGuardado.toObject();
    delete usuarioResponse.password;

    return usuarioResponse;
}

const loginUsuario = async (data) => {
    const { email, password } = data;

    if (!email || !password) {
        throw new Error("Todos los campos son obligatorios");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    const usuario = await Usuario.findOne({ email })
    if (!usuario || password !== usuario.password) {
        throw new Error("Email o contraseña incorrectos");
    }

    const token = jwt.sign(
        {
            userId: usuario._id,
            role: usuario.rol
        },
        SECRET_KEY,
        { expiresIn: "1h" }
    );

    return {
        usuario: {
            id: usuario._id,
            email: usuario.email,
            rol: usuario.rol
        },
        token: token
    };
}
const obtenerUsuario = async (id) => {

    if (!id) {
        throw new Error("El id es obligatorio");
    }

    const usuario = await Usuario
        .findById(id)
        .select('-password')
        .lean();

    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }

    if (
        usuario.fotoPerfil &&
        usuario.fotoPerfil.data
    ) {

        const base64 =
            usuario.fotoPerfil.data.toString('base64');

        usuario.fotoPerfil =
            `data:${usuario.fotoPerfil.contentType};base64,${base64}`;
    }

    return usuario;
};


const setPhoto = async (id, file) => {

    const usuario = await Usuario.findById(id);

    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }

    usuario.fotoPerfil = {
        data: file.buffer,
        contentType: file.mimetype
    };

    await usuario.save();

    return { message: 'Foto actualizada correctamente' };
}
const actualizarUsuario = async (id, datos) => {

    if (!id) throw new Error('El id es obligatorio');

    const { nombre, apellido, email } = datos;

    if (!nombre || !apellido || !email) {
        throw new Error("Campos incompletos");
    }

    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) throw new Error('Formato de email no válido');

        const existente = await Usuario.findOne({ email, _id: { $ne: id } });
        if (existente) throw new Error('El email ya está en uso');
    }

    const usuario = await Usuario.findByIdAndUpdate(
        id,
        { nombre, apellido, email },
        { new: true, select: '-password' }
    ).lean();

    if (!usuario) throw new Error('Usuario no encontrado');

    return usuario;
};

module.exports = {
    crearUsuario,
    loginUsuario,
    obtenerUsuario,
    setPhoto,
    actualizarUsuario
}