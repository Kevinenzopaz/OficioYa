const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// RUTAS
const trabajadorRoutes = require('../routes/trabajadorRoutes');
app.use('/trabajador', trabajadorRoutes);

// Rutas Usuario 
const usuarioRoutes = require('../routes/UsuarioRoutes')
app.use('/usuario', usuarioRoutes);

// Rutas Servicio
const servicioRoutes = require('../routes/ServicioRoutes')
app.use('/servicio', servicioRoutes)

// Rutas oficio
const oficioRoutes = require('../routes/OficioRoutes')
app.use('/oficios',oficioRoutes)

// Rutas Contrato
const contratoRoutes = require('../routes/ContratoRoutes');
app.use('/contrato', contratoRoutes);
const reseniaRoutes= require('../routes/ReseniaRoutes')
app.use('/resenia',reseniaRoutes)
// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/oficioYA');

const connection = mongoose.connection;

connection.once('open', () => {
  console.log('🟢 Conexión a la DB exitosa');
});

connection.on('error', (err) => {
  console.log('error en la conexion de la db', err);
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ response: 'success' });
});

// Server
app.listen(3000, () => {
  console.log('🚀 Server ready en http://localhost:3000');
});