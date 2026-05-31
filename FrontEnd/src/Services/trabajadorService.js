import apiFetch from "./apiClient";

const API_URL = "/trabajador";

export const crearTrabajador = async (trabajador) => {
  return await apiFetch(`${API_URL}/crear`, {
    method: "POST",
    body: JSON.stringify(trabajador),
  });
};

export const loginTrabajador = async (trabajador) => {


 
  const data = await apiFetch(`${API_URL}/login`, {
    method: "POST",
    body: JSON.stringify(trabajador),
  });

  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  

  return data;
};

  export const obtenerTrabajadores = async () => {
    return await apiFetch(`${API_URL}/getTrabajadores`, {
      method: "GET",
    });
  };
  
  export const obtenerTrabajadorPorId = async (id) => {
    return await apiFetch(`${API_URL}/${id}`, {
      method: "GET",
    });
  };
  
  export const obtenerTrabajadorActual = async () => {
    return await apiFetch(`${API_URL}/me`, {
      method: "GET",
    });
  };
  
  export const actualizarTrabajador = async (id, trabajador) => {
    return await apiFetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify(trabajador),
    });
};
export const setPhoto = async (imagen, id) => {
  const token = localStorage.getItem('token');

  if (!id || id === 'null') {
    throw new Error('No se encontró el ID del trabajador. Intente recargar la página.');
  }

  const formData = new FormData();
  formData.append('foto', imagen);

  const response = await fetch(`http://localhost:3000/trabajador/${id}/foto`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Error al actualizar foto');
  }
  return data;
};