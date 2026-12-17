
import api from "./usuarios";

export async function obtenerBiblioteca() {
    const respuesta = await api.get("/api/biblioteca");
    return respuesta.data;
}

export async function agregarBiblioteca(idJuegos) {
    const respuesta = await api.post("/api/biblioteca", {
        idJuegos
    });

    return respuesta.data;
}

export async function modificarFavorito(idJuego, favorito) {
    const respuesta = await api.patch(
        `/api/biblioteca/${idJuego}/favorito`,
        { favorito }
    );

    return respuesta.data;
}

export async function eliminarJuegoBiblioteca(idJuego) {
    const respuesta = await api.delete(
        `/api/biblioteca/${idJuego}`
    );

    return respuesta.data;
}
