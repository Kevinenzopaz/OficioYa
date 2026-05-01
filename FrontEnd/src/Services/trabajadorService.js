const API_URL = "http://localhost:3000/trabajador";

export const crearTrabajador = async (trabajador) => {
    const response = await fetch(`${API_URL}/crear`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(trabajador)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al registrar al trabajador');
    }

    return data;
};

export const loginTrabajador = async (trabajador) => {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(trabajador)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
    }

    return data;
}