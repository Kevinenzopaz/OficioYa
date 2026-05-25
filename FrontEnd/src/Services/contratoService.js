import apiFetch from "./apiClient";

const API_URL = "/contrato";

export async function crearContrato(data) {
  return await apiFetch(`${API_URL}/crear`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function obtenerMisContratos() {
  return await apiFetch(`${API_URL}/mis-contratos`, {
    method: "GET"
  });
}

export async function obtenerMisSolicitudes() {
  return await apiFetch(`${API_URL}/mis-solicitudes`, {
    method: "GET"
  });
}