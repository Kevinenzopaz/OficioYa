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

async function obtenerServiciosPorTrabajador(id) {
  return await apiFetch(`${API_URL}/trabajador/${id}`);
}

async function agregarImagenServicio(servicioId, imageBase64) {
  return await apiFetch(`${API_URL}/${servicioId}/imagenes`, {
    method: "PUT",
    body: JSON.stringify({ imageBase64 }),
  });
}

async function eliminarImagenServicio(servicioId, imageIndex) {
  return await apiFetch(`${API_URL}/${servicioId}/imagenes`, {
    method: "DELETE",
    body: JSON.stringify({ imageIndex }),
  });
}

export { crearServicio, obtenerServicios, obtenerServiciosPorTrabajador, agregarImagenServicio, eliminarImagenServicio };