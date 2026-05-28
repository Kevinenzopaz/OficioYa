const mongoose = require('mongoose');
const { Schema } = mongoose;

const ROL = ["usuario"];

const usuarioSchema = new Schema({
    nombre: String,
    apellido: String,
    email: String,
    password: String,

    fotoPerfil: {
        data: {
            type: Buffer,
            default: null
        },

        contentType: {
            type: String,
            default: "image/png"
        }
    },

    rol: {
        type: String,
        enum: ROL,
        default: "usuario"
    }
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;