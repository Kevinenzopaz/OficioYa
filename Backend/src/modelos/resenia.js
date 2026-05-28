const mongoose = require('mongoose');

const { Schema } = mongoose;

const reseniaSchema = new Schema({

    contratoId: {
        type: String,
        required: true
    },

    trabajadorId: {
        type: String,
        required: true
    },

    usuarioId: {
        type: String,
        required: true
    },

    puntaje: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    descripcion:{
        type: String,
        required:true
    },

    fotos: [
        {
            data: {
                type: Buffer,
                default: null
            },

            contentType: {
                type: String,
                default: "image/png"
            }
        }
    ],

    fechaCreacion: {
        type: Date,
        default: Date.now
    }

});

const Resenia = mongoose.model(
    'Resenia',
    reseniaSchema
);

module.exports = Resenia;