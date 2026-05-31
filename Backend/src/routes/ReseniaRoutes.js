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
    '/resenias/:id',
    reseniaController.getReseniasPorTrabajador
);

router.get(
    '/usuario/:usuarioId',
    reseniaController.getReseniasPorUsuario
);
router.get(
    "/tieneResenia/:contratoId",
    reseniaController.tieneResenia
);
module.exports = router;