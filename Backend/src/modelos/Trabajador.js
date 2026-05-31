const mongoose = require('mongoose')
const { Schema } = mongoose

const OFICIOS = ["electricista", "plomero", "carpintero", "pintor", "albanil", "gasista", "techista", "tecnico"]
const ROL = ["trabajador"]
const trabajadorSchema = new Schema({
    nombre: String,
    apellido: String,
    email: String,
    password: String,
    oficios: [{
        type: String
    }],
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
        default: "trabajador"
    }
})


const Trabajador = mongoose.model('Trabajador', trabajadorSchema);

module.exports = Trabajador;