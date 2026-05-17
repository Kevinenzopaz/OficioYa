const API_URL = 'http://localhost:3000/usuario';

export const registrarUsuario = async (usuario) => {
    const response = await fetch(`${API_URL}/crear`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuario)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al registrar al usuario');
    }

    return data;
}

export const loginUsuario = async (usuario) => {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuario)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
    }

    if (data.token) {
        localStorage.setItem("token", data.token);
    }

    return data;
}