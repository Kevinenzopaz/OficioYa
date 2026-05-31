import apiFetch from "./apiClient";

const API_URL = "/resenia";

export async function crearResenia(data) {

  const formData = new FormData();

  formData.append(
    "contratoId",
    data.contratoId
  );

  formData.append(
    "trabajadorId",
    data.trabajadorId
  );

  formData.append(
    "usuarioId",
    data.usuarioId
  );

  formData.append(
    "descripcion",
    data.descripcion
  );

  formData.append(
    "puntaje",
    data.puntaje
  );

  if (
    data.fotos &&
    data.fotos.length > 0
  ) {

    data.fotos.forEach((foto) => {

      formData.append(
        "fotos",
        foto
      );

    });
  }

  return await apiFetch(
    `${API_URL}/crear`,
    {
      method: "POST",
      body: formData
    }
  );
}

export async function obtenerReseniasPorTrabajador(
  id
) {

  return await apiFetch(
    `${API_URL}/resenias/${id}`,
    {
      method: "GET"
    }
  );
}

export async function obtenerReseniasPorUsuario() {

  const usuarioId =
    localStorage.getItem("id");

  return await apiFetch(
    `${API_URL}/usuario/${usuarioId}`,
    {
      method: "GET"
    }
  );
}
export const tieneResenia = async (
    contratoId
) => {

    return await apiFetch(
        `/resenia/tieneResenia/${contratoId}`,
        {
            method: "GET"
        }
    );
};