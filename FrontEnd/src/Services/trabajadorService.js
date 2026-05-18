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