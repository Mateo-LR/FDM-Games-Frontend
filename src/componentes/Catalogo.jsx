
import "../styles/Catalogo.css";
import "../styles/Modal.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Catalogo() {

    const [juegos, setJuegos] = useState([]);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

    const cargarJuegos = async () => {
        try {
            const datos = await obtenerJuegos();
            setJuegos(datos.juegos);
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

    return (
        <div className="catalogo">

            <div className="catalogo-header">
                <button className="btn-filtros">Filtros</button>
                <h2>Secciones</h2>

                <button onClick={abrirCrear}>
                    Crear juego
                </button>
            </div>

            <section className="seccion">

                <div className="seccion-header">
                    <h3>Zombis</h3>
                    <Link to="/seccion/zombis" className="redir-sec">
                        Ver sección completa ⟶
                    </Link>
                </div>

                <div className="cont-juegos">
                    <span className="flecha">‹</span>

                    <div className="cont-zombis">

                        {juegos.map((juego) => (
                            <div className="juego" key={juego.idJuego}>

                                <div className="portada">
                                    <img src={juego.Portada} alt={juego.Titulo} />
                                    <span className="precio">${juego.Precio}</span>
                                </div>

                                <h3>{juego.nombre}</h3>

                                <button onClick={() => abrirEditar(juego)}>
                                    Editar
                                </button>

                            </div>
                        ))}

                    </div>

                    <span className="flecha">›</span>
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
                            onEliminar={(id) => {
                                console.log("Eliminar videojuego:", id);
                            }}
                        />
                    </div>
                </div>
            )}

        </div>
    );
}
