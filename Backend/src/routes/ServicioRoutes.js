const express = require('express');
const router = express.Router();
const ServiceController = require('../controller/ServicioController');


router.post('/crear', ServiceController.crearServicio);
router.get('/', ServiceController.obtenerServicios);
module.exports = router; 