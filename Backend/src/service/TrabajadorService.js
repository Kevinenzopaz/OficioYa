const Trabajador = require('../modelos/Trabajador')
const { OFICIOS } = require('../utils/ListaOficios')
const jwt = require('jsonwebtoken');

const crearTrabajador = async (data) => {

    const { nombre, apellido, email, password, oficio } = data;

    if (!nombre || !apellido || !email || !password || !oficio) {
        throw new Error("Todos los campos son obligatorios");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("El formato del email no es válido");
    }

    const oficioValido = OFICIOS.includes(oficio);
    if (!oficioValido) {
        throw new Error("El oficio no es válido");
    }

    // Validar si el mail ya existe
    const existeEmail = await Trabajador.findOne({ email });
    if (existeEmail) {
        throw new Error("El email ya se encuentra registrado");
    }

    const trabajador = new Trabajador(data);
    const trabajadorGuardado = await trabajador.save();

    const trabajadorResponse = trabajadorGuardado.toObject();
    delete trabajadorResponse.password;

    return trabajadorResponse;
};

const login = async (data) => {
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
        "secreto", //esto va en variables de entorno (.env)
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

module.exports = {
    crearTrabajador,
    login
}
