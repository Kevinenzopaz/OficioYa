/**
 * Script de Seed para poblar los Oficios en MongoDB.
 * 
 * Uso:
 *   node src/seeds/seedOficios.js
 * 
 * Este script conecta a la DB, limpia la colección de oficios
 * e inserta los oficios predefinidos con titulo, descripcion e imagenUrl.
 */

const mongoose = require('mongoose');
const Oficio = require('../modelos/Oficio');

const OFICIOS_SEED = [
    {
        titulo: 'electricista',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2175/2175322.png'
    },
    {
        titulo: 'plomero',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2920/2920245.png'
    },
    {
        titulo: 'carpintero',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/4228/4228802.png'
    },
    {
        titulo: 'pintor',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/3281/3281289.png'
    },
    {
        titulo: 'albañil',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933245.png'
    },
    {
        titulo: 'gasista',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933116.png'
    },
    {
        titulo: 'techista',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933243.png'
    },
    {
        titulo: 'tecnico',
        imagenUrl: 'https://cdn-icons-png.flaticon.com/512/2933/2933119.png'
    }
];

const seedOficios = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/oficioYA');
        console.log('🟢 Conectado a MongoDB');

        // Limpiar colección existente
        await Oficio.deleteMany({});
        console.log('🗑️  Colección de oficios limpiada');

        // Insertar oficios
        const inserted = await Oficio.insertMany(OFICIOS_SEED);
        console.log(`✅ ${inserted.length} oficios insertados exitosamente:`);
        inserted.forEach(o => console.log(`   - ${o.titulo} (${o._id})`));

    } catch (error) {
        console.error('❌ Error en el seed:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('🔴 Desconectado de MongoDB');
        process.exit(0);
    }
};

seedOficios();
