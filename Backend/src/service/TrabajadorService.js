const Trabajador =require('../modelos/Trabajador')


const crearTrabajador = async (data) => {
    const trabajador = new Trabajador(data);
    const result = await trabajador.save();
    return result;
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
};module.exports={
    crearTrabajador,
    login
}
