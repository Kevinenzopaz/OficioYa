const API_URL = "http://localhost:3000";

const apiFetch = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem("token");

    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token"); 
      window.location.href = "/login";  
      throw new Error("Sesión expirada o token inválido");
    }

    // 🔹 manejo global de errores
    if (!response.ok) {
      throw new Error(data.error || "Error en la request");
    }

    return data;

  } catch (error) {
    console.error("API ERROR:", error.message);
    throw error;
  }
};

export default apiFetch;