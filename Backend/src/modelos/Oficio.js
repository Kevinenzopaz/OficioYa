const mongoose = require('mongoose');
const { Schema } = mongoose;

const oficioSchema = new Schema({
    titulo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    imagenUrl: {
        type: String,
        default: ''
    }
});

const Oficio = mongoose.model('Oficio', oficioSchema);

module.exports = Oficio;
