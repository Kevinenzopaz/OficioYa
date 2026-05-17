import apiFetch from "./apiClient";

const API_URL = "/oficios";

export async function getOficios() {
    return await apiFetch(`${API_URL}`);
}

export default getOficios;