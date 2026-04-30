const mongoose = require('mongoose');
const { Schema } = mongoose;
const { OFICIOS } = require('../utils/ListaOficios');

const servicioSchema = new Schema({
    titulo:{type:String,
        enum:OFICIOS
    },
    descripcion:String,
    trabajadorId:Number
})

const Servicio = mongoose.model('Servicio', servicioSchema);

module.exports = Servicio