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