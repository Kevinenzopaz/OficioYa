const { getOficios } = require("../service/oficioService");

const obtenerOficios = (req, res) => {
    try {
        const oficios = getOficios();
        res.status(200).json(oficios);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener oficios", error });
    }
};

module.exports = {
    obtenerOficios
}; 