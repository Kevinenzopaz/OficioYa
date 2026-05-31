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
export const getUsuario = async () => {

    const token = localStorage.getItem("token");

    const id = (localStorage.getItem("id"));

    const response = await fetch(`${API_URL}/obtenerUsuario/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al obtener usuario');
    }

    return data;
}
export const setPhoto = async (imagen) => {

    const token = localStorage.getItem("token");

    const id = localStorage.getItem("id");

    const formData = new FormData();

    formData.append("foto", imagen);

    const response = await fetch(
        `${API_URL}/usuarios/${id}/foto`,
        {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al actualizar foto');
    }

    return data;
}
export const actualizarUsuario = async (datosActualizados) => {

    const token = localStorage.getItem("token");

    const id = localStorage.getItem("id");

    const response = await fetch(`${API_URL}/actualizar/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(datosActualizados)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Error al actualizar usuario');
    }

    return data;
}