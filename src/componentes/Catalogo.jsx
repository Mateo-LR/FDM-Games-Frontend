import "../styles/Catalogo.css";
import "../styles/Modal.css";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import FormularioJuego from "./FormularioJuego"
import {obtenerJuegos, crearJuego, eliminarJuego, modificarJuego} from "../api/juegos"

export default function Catalogo() {

    const [juegos, setJuegos] = useState([]);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

    const carruselRef = useRef(null);
    const moverCarrusel = (direccion) => {
        if (!carruselRef.current) return;

        carruselRef.current.scrollBy({
            left: direccion * 300,
            behavior: "smooth"
        });
    };
    const cargarJuegos = async () => {
        try {
            const datos = await obtenerJuegos();
            console.log("Respuesta completa:", datos);
            const listaJuegos = datos.juegos.juegos;
            console.log("Lista de juegos:", listaJuegos);
            setJuegos(Array.isArray(listaJuegos) ? listaJuegos : []);
        } catch (error) {
            console.error("Error al cargar los juegos:", error);
        }
    };

    useEffect(() => {
        cargarJuegos();
    }, []);

    const abrirCrear = () => {
        setJuegoSeleccionado(null);
        setModalAbierto(true);
    };

    const abrirEditar = (juego) => {
        setJuegoSeleccionado(juego);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        setModalAbierto(false);
        setJuegoSeleccionado(null);
    };

    const guardarJuego = async (datos) => {
        try {
            if (juegoSeleccionado) {
                await modificarJuego(juegoSeleccionado.idJuego, datos);
            } else {
                await crearJuego(datos);
            }

            cerrarModal();
            await cargarJuegos();

        } catch (error) {
            console.error("Error al guardar el juego:", error);
        }
    };

    const borrarJuego = async (id) => {
        const confirmar = window.confirm(
            "¿Estás seguro de que querés eliminar este videojuego?"
        );

        if (!confirmar) return;

        try {
            await eliminarJuego(id);

            cerrarModal();
            await cargarJuegos();

        } catch (error) {
            console.error("Error al eliminar el juego:", error);
            alert("No se pudo eliminar el juego.");
        }
    };

    const obtenerRutaImagen = (ruta) => {
        if (!ruta) return null;
        if (ruta.startsWith("http")) {
            return ruta;
        }
        if (!ruta.includes("/juegos/")) {
            ruta = `/uploads/juegos/${ruta.split("/").pop()}`;
        }

        return `http://localhost:3000${ruta}`;
    };

    const [usuario, setUsuario] = useState(() => {
    try {
        return JSON.parse(localStorage.getItem("usuario")) || null;
    } catch {
        return null;
    }
    });
    const esAdministrador = usuario?.rol === "admin" || usuario?.Rol === "admin";

    useEffect(() => {
        const actualizarUsuario = () => {
            try {
                setUsuario(
                    JSON.parse(localStorage.getItem("usuario")) || null
                );
            } catch {
                setUsuario(null);
            }
        };
        window.addEventListener("authChange", actualizarUsuario);
        return () => {
            window.removeEventListener("authChange", actualizarUsuario);
        };
    }, []);
    return (
        <div className="catalogo">

            <div className="catalogo-header">
                <button className="btn-filtros">Filtros</button>
                <h2>Secciones</h2>

                {esAdministrador && (
                    <button className="btn-crear-juego" onClick={abrirCrear}>
                        <span>Crear juego</span>
                        <svg
                            className="icono-mas"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M12 3v18M3 12h18" />
                        </svg>
                    </button>
                )}

            </div>

            <section className="seccion">

                <div className="seccion-header">
                    <h3>Zombis</h3>
                    <Link to="/seccion/zombis" className="redir-sec">
                        Ver sección completa ⟶
                    </Link>
                </div>

                <div className="cont-juegos">

                    <button
                        className="flecha flecha-izquierda"
                        onClick={() => moverCarrusel(-1)}
                        aria-label="Ver juegos anteriores"
                    >
                        ‹
                    </button>

                    <div className="cont-zombis" ref={carruselRef}>

                        {juegos.map((juego) => (
                            <div className="juego" key={juego.idJuego}>

                                <div className="portada">

                                    <Link to={`/detallejuego/${juego.idJuego}`}>
                                        {juego.Portada ? (
                                            <img
                                                src={obtenerRutaImagen(juego.Portada)}
                                                alt={juego.Titulo}
                                            />
                                        ) : (
                                            <span>Sin portada disponible</span>
                                        )}
                                    </Link>

                                    <span className="precio">
                                        ${juego.Precio}
                                    </span>

                                </div>

                                <Link
                                    to={`/detallejuego/${juego.idJuego}`}
                                    className="link-detalle"
                                >
                                    <h3>{juego.Titulo}</h3>
                                </Link>

                                {esAdministrador && (
                                    <button className="btn-editar-j" onClick={() => abrirEditar(juego)}>
                                        Editar
                                    </button>
                                )}

                            </div>
                        ))}

                    </div>

                    <button
                        className="flecha flecha-derecha"
                        onClick={() => moverCarrusel(1)}
                        aria-label="Ver juegos siguientes"
                    >
                        ›
                    </button>

                </div>

            </section>

            {modalAbierto && (
                <div className="modal-overlay" onClick={cerrarModal}>
                    <div
                        className="modal-contenido"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="modal-cerrar"
                            onClick={cerrarModal}
                        >
                            ✕
                        </button>

                        <FormularioJuego
                            juego={juegoSeleccionado}
                            onGuardar={guardarJuego}
                            onCancelar={cerrarModal}
                            onEliminar={borrarJuego}
                        />
                    </div>
                </div>
            )}

        </div>
    );
}
