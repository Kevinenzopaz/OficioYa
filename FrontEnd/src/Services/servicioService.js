const API_URL = "http://localhost:3000/servicio";



async function crearServicio(servicio) {
    const response = await fetch(`${API_URL}/crear`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(servicio)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al crear el servicio');
    }

    return data;
}

async function obtenerServicios() {
    const response = await fetch(`${API_URL}/`);
    const data = await response.json();
    return data;
}

export { crearServicio, obtenerServicios }