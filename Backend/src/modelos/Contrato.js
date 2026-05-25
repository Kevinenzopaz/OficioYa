const mongoose = require('mongoose');
const { Schema } = mongoose;

const contratoSchema = new Schema({
    usuarioId: { 
        type: String, 
        required: true 
    },
    trabajadorId: { 
        type: String, 
        required: true 
    },
    servicioTitulo: { 
        type: String, 
        required: true
    },
    titulo: { 
        type: String, 
        required: true 
    },
    descripcion: { 
        type: String, 
        required: true 
    },
    telefono: { 
        type: String, 
        required: true 
    },
    ubicacion: { 
        type: String, 
        required: true 
    },
    fotos: [{ type: String }],
    
    estado: {
        type: String,
        enum: ['pendiente', 'revision', 'aceptado', 'rechazado'],
        default: 'pendiente' 
    },
    fechaCreacion: { 
        type: Date, 
        default: Date.now 
    }
});

const Contrato = mongoose.model('Contrato', contratoSchema);
module.exports = Contrato;