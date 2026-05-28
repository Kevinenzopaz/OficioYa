const express = require('express');

const router = express.Router();

const reseniaController =
    require('../controller/ReseniaController');

const upload =
    require('../middleware/multer');

router.post(
    '/crear',
    upload.array('fotos'),
    reseniaController.crearResenia
);

router.get(
    '/trabajador/:trabajadorId',
    reseniaController.getReseniasPorTrabajador
);

router.get(
    '/usuario/:usuarioId',
    reseniaController.getReseniasPorUsuario
);

module.exports = router;