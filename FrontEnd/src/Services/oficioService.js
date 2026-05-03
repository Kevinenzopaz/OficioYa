const API_URL = "http://localhost:3000/oficios";
 async function obtenerOficios(){
    const response = await fetch(`${API_URL}/getOficios`, {
        method: 'GET'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al obtener los oficios');
    }

    return data;
};
export default obtenerOficios