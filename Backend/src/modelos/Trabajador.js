const mongoose = require('mongoose')
const { Schema } = mongoose

const OFICIOS = ["electricista", "plomero", "carpintero", "pintor", "alabanil", "gasista", "techista", "tecnico"]
const ROL = ["trabajador"]
const trabajadorSchema = new Schema({
    nombre: String,
    apellido: String,
    email: String,
    password: String,
    oficio: {
        type: String,
        enum: OFICIOS
    },
    role: {
        type: String,
        enum: ROL,
        default: "trabajador"
    }

})


const Trabajador = mongoose.model('Trabajador', trabajadorSchema);

module.exports = Trabajador;
