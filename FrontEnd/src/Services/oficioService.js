import apiFetch from "./apiClient";

const API_URL = "/oficios";

async function obtenerOficios() {
  return await apiFetch(`${API_URL}/getOficios`);
}

export default obtenerOficios;