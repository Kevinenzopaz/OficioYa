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
export async function obtenerContratosEnRevision() {

  const trabajadorId = localStorage.getItem("id");
console.log(trabajadorId)
  return await apiFetch(
    `${API_URL}/trabajador/${trabajadorId}/revision`,
    {
      method: "GET"
    }
  );
}

export async function obtenerContratosRechazados() {

  const trabajadorId = localStorage.getItem("id");
console.log(trabajadorId)
  return await apiFetch(
    `${API_URL}/trabajador/${trabajadorId}/rechazados`,
    {
      method: "GET"
    }
  );
}

export async function obtenerContratosAceptados() {

  const trabajadorId = localStorage.getItem("id");
console.log(trabajadorId)
  return await apiFetch(
    `${API_URL}/trabajador/${trabajadorId}/aceptados`,
    {
      method: "GET"
    }
  );
}