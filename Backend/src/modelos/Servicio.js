const mongoose = require('mongoose');
const { Schema } = mongoose;
const { OFICIOS } = require('../utils/ListaOficios');

const servicioSchema = new Schema({
    titulo: {
        type: String,
        enum: OFICIOS
    },
    descripcion: String,
    trabajadorId: String
})

const Servicio = mongoose.model('Servicio', servicioSchema);

module.exports = Servicio