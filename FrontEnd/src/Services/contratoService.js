import apiFetch from "./apiClient";

const API_URL = "/contrato";

export async function crearContrato(data) {
  return await apiFetch(`${API_URL}/crear`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}