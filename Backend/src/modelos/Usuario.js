const mongoose = require('mongoose');
const { Schema } = mongoose;

const ROL = ["usuario"]

const usuarioSchema = new Schema({
    nombre: String,
    apellido: String,
    email: String,
    password: String,
    rol: {
        type: String,
        enum: ROL,
        default: "usuario"
    }
})

const Usuario = mongoose.model('Usuario', usuarioSchema);
module.exports = Usuario;