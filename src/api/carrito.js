
import api from "./usuarios";

export async function obtenerCarrito() {
    const respuesta = await api.get("/api/carrito");
    return respuesta.data;
}

export async function agregarAlCarrito(idJuego) {
    const respuesta = await api.post("/api/carrito", { idJuego });
    return respuesta.data;
}

export async function cambiarCantidadCarrito(idJuego, cantidad) {
    const respuesta = await api.put(`/api/carrito/${idJuego}`, {
        cantidad
    });
    return respuesta.data;
}

export async function eliminarDelCarrito(idJuego) {
    const respuesta = await api.delete(`/api/carrito/${idJuego}`);
    return respuesta.data;
}

export async function comprarCarrito() {
    const respuesta = await api.post("/api/carrito/comprar");
    return respuesta.data;
}
