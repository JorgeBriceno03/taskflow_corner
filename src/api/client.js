const API_URL = "https://taskflow-cornerbackend.vercel.app/api";

export const obtenerTareasAPI = async () => {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Error al obtener las tareas");
    }

    return await response.json();
};

export const crearTareaAPI = async (data) => {

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.mensaje);
    }

    return await response.json();
};

export const completarTareaAPI = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH"
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.mensaje);
    }

    return await response.json();
};

export const eliminarTareaAPI = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.mensaje);
    }
};