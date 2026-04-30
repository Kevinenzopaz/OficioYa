const express = require('express');
const router = express.Router();
const trabajadorController = require('../controller/trabajadorController');


router.post('/crear', trabajadorController.crearTrabajador);
router.post('/login', trabajadorController.loginTrabajador);
module.exports = router;