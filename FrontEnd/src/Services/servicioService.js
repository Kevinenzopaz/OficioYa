import apiFetch from "./apiClient";

const API_URL = "/servicio";

async function crearServicio(servicio) {
  return await apiFetch(`${API_URL}/crear`, {
    method: "POST",
    body: JSON.stringify(servicio),
  });
}

async function obtenerServicios() {
  return await apiFetch(`${API_URL}/`);
}

export { crearServicio, obtenerServicios };