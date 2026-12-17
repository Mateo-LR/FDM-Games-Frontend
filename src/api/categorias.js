import api from "./usuarios";

export async function obtenerCategorias() {
    const respuesta = await api.get("/api/categorias");
    return respuesta.data;
}
