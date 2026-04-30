
const servicioService = require('../service/ServicioService')

// crear
async function crearServicio (req,res){
    try {
        const data = req.body;
        const result = await servicioService.crearServicio(data);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports={
    crearServicio
}