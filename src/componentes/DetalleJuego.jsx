import "../styles/DetalleJuego.css";
import "../styles/Modal.css"
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerCarrito } from "../api/carrito";
import FormularioJuego from "./FormularioJuego";
import { obtenerJuegos, modificarJuego, eliminarJuego } from "../api/juegos";
import { createPortal } from "react-dom";
import { obtenerBiblioteca } from "../api/biblioteca";

export default function DetalleJuego({ onAgregarCarrito }) {
    const navigate = useNavigate();
    const [estaEnCarrito, setEstaEnCarrito] = useState(false);
    const [agregando, setAgregando] = useState(false);
    const { id } = useParams();
    const [juego, setJuego] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [usuario] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("usuario")) || null;
        } catch {
            return null;
        }
    });
    const [estaEnBiblioteca, setEstaEnBiblioteca] = useState(false);
    const esAdministrador =
    usuario?.rol === "admin" || usuario?.Rol === "admin";

    useEffect(() => {
        const verificarBiblioteca = async () => {
            try {
                const respuesta = await obtenerBiblioteca();
                const juegosBiblioteca = respuesta.juegos || [];

                const encontrado = juegosBiblioteca.some(
                    item => Number(item.idJuego) === Number(id)
                );

                setEstaEnBiblioteca(encontrado);

            } catch (error) {
                console.error("Error al verificar la biblioteca:", error);
                setEstaEnBiblioteca(false);
            }
        };

        verificarBiblioteca();
    }, [id]);

    useEffect(() => {
        const cargarJuego = async () => {
            try {
                setCargando(true);
                setError("");

                const respuesta = await obtenerJuegos();

                const listaJuegos = Array.isArray(respuesta?.juegos?.juegos)
                    ? respuesta.juegos.juegos
                    : Array.isArray(respuesta?.juegos)
                    ? respuesta.juegos
                    : Array.isArray(respuesta)
                    ? respuesta
                    : [];

                const encontrado = listaJuegos.find(
                    (j) => String(j.idJuego) === String(id)
                );

                if (!encontrado) {
                    setError("No se encontró el videojuego.");
                    setJuego(null);
                    return;
                }

                setJuego(encontrado);

            } catch (error) {
                console.error("Error al cargar el videojuego:", error);
                setError("No se pudo cargar la información del videojuego.");
            } finally {
                setCargando(false);
            }
        };

        cargarJuego();
    }, [id]);

    useEffect(() => {
        const verificarCarrito = async () => {
            try {
                const respuesta = await obtenerCarrito();

                const juegosCarrito = respuesta.juegos || [];

                const encontrado = juegosCarrito.some(
                    item => Number(item.idJuego) === Number(id)
                );

                setEstaEnCarrito(encontrado);

            } catch (error) {
                console.error("Error al verificar el carrito:", error);
                setEstaEnCarrito(false);
            }
        };

        verificarCarrito();
    }, [id]);

    const borrarJuego = async (idJuego) => {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés eliminar este videojuego?"
        );

        if (!confirmar) return;

        try {
            await eliminarJuego(idJuego);

            setModalAbierto(false);
            navigate("/catalogo");

        } catch (error) {
            console.error("Error al eliminar el juego:", error);
            alert("No se pudo eliminar el juego.");
        }
    };
    const manejarAgregarCarrito = async () => {
        if (estaEnBiblioteca || estaEnCarrito) {
            navigate(estaEnBiblioteca ? "/biblioteca" : "/carrito");
            return;
        }
        
        if (estaEnCarrito) {
            navigate("/carrito");
            return;
        }

        try {
            setAgregando(true);

            await onAgregarCarrito?.(juego.idJuego);

            setEstaEnCarrito(true);

        } catch (error) {
            console.error("Error al agregar al carrito:", error);
            alert("No se pudo agregar el juego al carrito.");
        } finally {
            setAgregando(false);
        }
    };

    const obtenerRutaImagen = (ruta) => {
        if (!ruta) return null;

        if (ruta.startsWith("http")) {
            return ruta;
        }
        ruta = ruta.replace(/\\/g, "/");
        ruta = ruta.replace(/^\/+/, "");
        if (ruta.startsWith("uploads/juegos/")) {
            return `http://localhost:3000/${ruta}`;
        }
        if (ruta.startsWith("uploads/")) {
            return `http://localhost:3000/${ruta.replace(
                "uploads/",
                "uploads/juegos/"
            )}`;
        }
        return `http://localhost:3000/uploads/juegos/${ruta.split("/").pop()}`;
};



    const convertirArray = (valor) => {
        if (!valor) return [];
        if (Array.isArray(valor)) return valor;
        try {
            const resultado = JSON.parse(valor);
            return Array.isArray(resultado) ? resultado : [resultado];
        } catch {
            return String(valor).split(",").map(item => item.trim());
        }
    };

    if (cargando) {
        return <div className="detalle-juego">Cargando videojuego...</div>;
    }

    if (error || !juego) {
        return <div className="detalle-juego">{error}</div>;
    }

    const categorias = convertirArray(juego.Categoria);
    const tipos = convertirArray(juego.Tipo);

    const guardarCambios = async (datos) => {
        try {
            await modificarJuego(juego.idJuego, datos);
            setModalAbierto(false);
            window.location.reload();
        } catch (error) {
            console.error("Error al modificar el juego:", error);
        }
    };

    return (
        <div className="detalle-juego">
            <div className="contenido-juego">
                <aside className="imagenes-juego">

                    <div className="portada-principal">

                        {juego.Portada ? (
                            <img
                                src={obtenerRutaImagen(juego.Portada)}
                                alt={juego.Titulo}
                                onError={(e) => {
                                    console.error("Error al cargar portada:", e.target.src);
                                    e.target.style.display = "none";
                                }}
                            />
                        ) : (
                            <div className="sin-imagen">
                                Sin portada disponible
                            </div>
                        )}

                        {esAdministrador && (
                            <button
                                className="btn-editar-portada"
                                onClick={() => setModalAbierto(true)}
                                title="Editar videojuego"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                </svg>
                            </button>
                        )}

                    </div>

                    <div className="compra-juego">
                        <div className="precio-juego">
                            <span>Precio</span>
                            <h2>${juego.Precio}</h2>
                        </div>

                        <button
                            className={`btn-carrito ${estaEnBiblioteca ? "en-biblioteca" : ""}`}
                            onClick={manejarAgregarCarrito}
                            disabled={agregando || estaEnBiblioteca}
                        >
                            {estaEnBiblioteca
                                ? "✓ En biblioteca"
                                : agregando
                                    ? "Agregando..."
                                    : estaEnCarrito
                                        ? "✓ En el carrito"
                                        : "+ Añadir al carrito"
                            }
                        </button>
                    </div>

                </aside>

                <main className="info-juego">

                    <div className="banner-juego">
                        {juego.Banner && (
                            <img
                                src={obtenerRutaImagen(juego.Banner)}
                                alt={`Banner de ${juego.Titulo}`}
                            />
                        )}

                        <div className="banner-overlay">
                            <span className="etiqueta-juego">VIDEOJUEGO</span>
                            <h1>{juego.Titulo}</h1>
                        </div>
                    </div>

                    <section className="descripcion-juego">
                        <h2>Acerca de este juego</h2>
                        <p>
                            {juego.DescJuego ||
                                "Este videojuego todavía no tiene una descripción."}
                        </p>
                    </section>

                    <section className="caracteristicas">
                        <h2>Características</h2>
                        <div className="caracteristicas-grid">
                            <div className="caracteristica">
                                <span>Categorías</span>
                                <div className="etiquetas">
                                    {categorias.length > 0
                                        ? categorias.map((categoria, index) => (
                                            <span key={index}>{categoria}</span>
                                        ))
                                        : <span>Sin categoría</span>
                                    }
                                </div>
                            </div>

                            <div className="caracteristica">
                                <span>Tipo de juego</span>
                                <div className="etiquetas">
                                    {tipos.length > 0
                                        ? tipos.map((tipo, index) => (
                                            <span key={index}>{tipo}</span>
                                        ))
                                        : <span>Sin tipo</span>
                                    }
                                </div>
                            </div>

                            <div className="caracteristica">
                                <span>Saga</span>
                                <strong>{juego.Saga || "Sin saga"}</strong>
                            </div>

                        </div>
                    </section>

                </main>
            </div>
            {modalAbierto && createPortal(
                <div
                    className="modal-overlay"
                    onClick={() => setModalAbierto(false)}
                >
                    <div
                        className="modal-contenido"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <FormularioJuego
                            juego={juego}
                            onGuardar={guardarCambios}
                            onCancelar={() => setModalAbierto(false)}
                            onEliminar={borrarJuego}
                        />
                    </div>
                </div>,
                document.body
            )}
        </div>
    );

}
