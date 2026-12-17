import { useNavigate, Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { obtenerCarrito, cambiarCantidadCarrito, eliminarDelCarrito, comprarCarrito } from "../api/carrito";
import "../styles/Carrito.css";

const obtenerRutaImagen = (ruta) => {
    if (!ruta) return "/placeholder.png";
    if (ruta.startsWith("http")) return ruta;

    return `http://localhost:3000/${ruta.replace(/^\/+/, "")}`;
};

const formatearPrecio = (precio) => {
    return Number(precio || 0).toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });
};

const mostrarDatos = (datos) => {
    if (!datos) return [];

    if (Array.isArray(datos)) return datos;

    try {
        const resultado = JSON.parse(datos);
        return Array.isArray(resultado) ? resultado : [resultado];
    } catch {
        return String(datos).split(",").map(item => item.trim());
    }
};

export default function Carrito() {

    const [juegos, setJuegos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [procesando, setProcesando] = useState(false);

    const navigate = useNavigate();

    const cargarCarrito = async () => {
        try {
            setCargando(true);
            setError("");

            const respuesta = await obtenerCarrito();

            setJuegos(respuesta.juegos || []);

        } catch (error) {
            console.error("Error al cargar el carrito:", error);

            setError(
                error.response?.data?.mensaje ||
                "No se pudo cargar el carrito."
            );
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarCarrito();
    }, []);

    const eliminarJuego = async (idJuego) => {
        try {
            await eliminarDelCarrito(idJuego);
            await cargarCarrito();

        } catch (error) {
            console.error("Error al eliminar:", error);

            alert(
                error.response?.data?.mensaje ||
                "No se pudo eliminar el juego."
            );
        }
    };

    const cambiarCantidad = async (idJuego, cantidad) => {
        try {
            await cambiarCantidadCarrito(idJuego, cantidad);
            await cargarCarrito();

        } catch (error) {
            console.error("Error al cambiar cantidad:", error);

            alert(
                error.response?.data?.mensaje ||
                "No se pudo modificar la cantidad."
            );
        }
    };

    const comprar = async () => {
        if (juegos.length === 0 || procesando) return;

        try {
            setProcesando(true);

            await comprarCarrito();

            alert("¡Compra realizada correctamente!");

            navigate("/biblioteca");

        } catch (error) {
            console.error("Error al comprar:", error);

            alert(
                error.response?.data?.mensaje ||
                "No se pudo completar la compra."
            );

        } finally {
            setProcesando(false);
        }
    };

    const cantidadTotal = useMemo(
        () => juegos.reduce(
            (total, juego) => total + Number(juego.cantidad || 1),
            0
        ),
        [juegos]
    );

    const precioTotal = useMemo(
        () => juegos.reduce(
            (total, juego) =>
                total +
                Number(juego.Precio || 0) *
                Number(juego.cantidad || 1),
            0
        ),
        [juegos]
    );

    if (cargando) {
        return (
            <main className="carrito">
                <div className="carrito-fondo"></div>
                <section className="carrito-contenido">
                    <h2>Cargando carrito...</h2>
                </section>
            </main>
        );
    }

    return (
        <main className="carrito">

            <div className="carrito-fondo"></div>

            <section className="carrito-contenido">

                <header className="carrito-header">

                    <div className="carrito-icono">
                        <i className="fa-solid fa-cart-shopping"></i>
                    </div>

                    <div>
                        <h1>Mi carrito</h1>
                        <p>Acá irán todos los juegos que desees comprar.</p>
                    </div>

                    <span className="carrito-contador">
                        {cantidadTotal} {cantidadTotal === 1 ? "juego" : "juegos"}
                    </span>

                </header>

                {error && (
                    <div className="carrito-error">
                        {error}
                        <button onClick={cargarCarrito}>
                            Reintentar
                        </button>
                    </div>
                )}

                <section className="carrito-lista">

                    {juegos.length === 0 ? (

                        <div className="carrito-vacio">
                            <i className="fa-solid fa-cart-arrow-down"></i>

                            <h2>Tu carrito está vacío</h2>

                            <p>
                                ¡Explorá nuestro catálogo y encontrá tu próximo juego!
                            </p>

                            <Link to="/catalogo" className="btn-explorar">
                                Explorar juegos
                            </Link>
                        </div>

                    ) : (

                        juegos.map((juego) => (

                            <article
                                className="carrito-producto"
                                key={juego.idJuego}
                            >

                                <img
                                    className="producto-portada"
                                    src={obtenerRutaImagen(juego.Portada)}
                                    alt={juego.Titulo}
                                />

                                <div className="producto-detalles">

                                    <h2>{juego.Titulo}</h2>

                                    <span className="producto-precio">
                                        {formatearPrecio(juego.Precio)}
                                    </span>

                                    <div className="producto-etiquetas">

                                        <div>
                                            <span className="etiqueta-titulo">
                                                Categoría
                                            </span>

                                            <span>
                                                {mostrarDatos(juego.Categoria).join(", ") || "Sin categoría"}
                                            </span>
                                        </div>

                                        <div>
                                            <span className="etiqueta-titulo">
                                                Tipo
                                            </span>

                                            <span>
                                                {mostrarDatos(juego.Tipo).join(", ") || "Sin tipo"}
                                            </span>
                                        </div>

                                    </div>

                                </div>

                                <div className="producto-acciones">

                                    <button
                                        className="btn-eliminar"
                                        title="Eliminar del carrito"
                                        onClick={() => eliminarJuego(juego.idJuego)}
                                    >
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>

                                    <div className="producto-cantidad">

                                        <button
                                            onClick={() =>
                                                cambiarCantidad(
                                                    juego.idJuego,
                                                    Math.max(
                                                        1,
                                                        Number(juego.cantidad || 1) - 1
                                                    )
                                                )
                                            }
                                            disabled={Number(juego.cantidad || 1) <= 1}
                                        >
                                            -
                                        </button>

                                        <span>
                                            {Number(juego.cantidad || 1)}
                                        </span>

                                        <button
                                            onClick={() =>
                                                cambiarCantidad(
                                                    juego.idJuego,
                                                    Number(juego.cantidad || 1) + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <Link
                                        to={`/detallejuego/${juego.idJuego}`}
                                        className="btn-ver-juego"
                                    >
                                        Ver juego
                                    </Link>

                                </div>

                            </article>

                        ))

                    )}

                </section>

                {juegos.length > 0 && (

                    <footer className="carrito-resumen">

                        <div className="resumen-dato">
                            <span>Precio total</span>
                            <strong>{formatearPrecio(precioTotal)}</strong>
                        </div>

                        <div className="resumen-dato">
                            <span>Cantidad</span>
                            <strong>{cantidadTotal}</strong>
                        </div>

                        <button
                            className="btn-comprar"
                            onClick={comprar}
                            disabled={procesando}
                        >
                            {procesando ? "Procesando..." : "Comprar"}

                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                    </footer>

                )}

            </section>

        </main>
    );
}
