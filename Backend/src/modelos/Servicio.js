const mongoose = require('mongoose');
const { Schema } = mongoose;

const servicioSchema = new Schema({
    titulo: {
        type: String,
        required: true
    },
    oficio: {
        type: String,
        ref: 'Oficio',
        required: true
    },
    descripcion: String,
    trabajadorId: String
})

const Servicio = mongoose.model('Servicio', servicioSchema);

module.exports = Servicio 