const Trabajador = require('../modelos/Trabajador')
const { OFICIOS } = require('../utils/ListaOficios')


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
    const user = await Trabajador.findOne({ email });
    if (!user) {
        throw new Error("Email incorrecto");
    }
    if (password !== user.password) {
        throw new Error("contraseña incorrecta");
    }

    /*generar token
    const token = jwt.sign(
        {
            userId: user._id,
            role: user.role
        },
        "secreto", // después lo pasás a .env
        { expiresIn: "1h" }
    );*/

    return {
        user: {
            id: user._id,
            email: user.email,
            role: user.role
        }
    };
}; module.exports = {
    crearTrabajador,
    login
}
