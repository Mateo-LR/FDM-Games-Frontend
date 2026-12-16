import api from "./usuarios";

export async function obtenerJuegos() {
    const respuesta = await api.get("/api/juegos");
    return respuesta.data;
}

export async function crearJuego(datos) {
    const respuesta = await api.post("/api/juegos", datos);
    return respuesta.data;
}

export async function modificarJuego(id, datos) {
    const respuesta = await api.put(`/api/juegos/${id}`, datos);
    return respuesta.data;
}


export async function eliminarJuego(id) {
    const respuesta = await api.delete(`/api/juegos/${id}`);
    return respuesta.data;
}