const express = require("express");
const router = express.Router();
const { obtenerOficios } = require("../controller/oficioController");

router.get("/getOficios", obtenerOficios);

module.exports = router;