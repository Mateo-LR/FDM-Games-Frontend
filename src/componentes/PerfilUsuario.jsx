import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PerfilUsuario.css";
import user from "../assets/iconos/icono-user.svg";
import { modificarPerfil } from "../api/auth";

export default function PerfilUsuario() {

    const navigate = useNavigate();

    const [usuario, setUsuario] = useState(() => {
        return JSON.parse(localStorage.getItem("usuario") || "{}");
    });

    const [modalAbierto, setModalAbierto] = useState(false);
    const [nombre, setNombre] = useState(usuario.nombre || "");
    const [email, setEmail] = useState(usuario.email || "");
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    function abrirModal() {
        setNombre(usuario.nombre || "");
        setEmail(usuario.email || "");
        setMensaje("");
        setError("");
        setModalAbierto(true);
    }

    function cerrarModal() {
        if (cargando) return;

        setModalAbierto(false);
        setMensaje("");
        setError("");
    }

    async function guardarCambios(e) {
        e.preventDefault();

        setMensaje("");
        setError("");

        if (!nombre.trim() || !email.trim()) {
            setError("Completá todos los campos");
            return;
        }

        try {
            setCargando(true);

            const respuesta = await modificarPerfil(
                nombre.trim(),
                email.trim()
            );

            const usuarioActualizado = {
                ...usuario,
                ...respuesta.usuario
            };

            setUsuario(usuarioActualizado);

            localStorage.setItem(
                "usuario",
                JSON.stringify(usuarioActualizado)
            );

            window.dispatchEvent(new Event("authChange"));

            setModalAbierto(false);

        } catch (error) {
            console.error("Error al modificar perfil:", error);

            setError(
                error.response?.data?.mensaje ||
                "No se pudo actualizar el perfil"
            );
        } finally {
            setCargando(false);
        }
    }

    function cerrarSesion() {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");

        window.dispatchEvent(new Event("authChange"));
        navigate("/catalogo");
    }

    const juegosComprados = [
        {
            nombre: "Resident Evil Requiem",
            imagen: "../assets/resident-evil-requiem.jpg"
        },
        {
            nombre: "Resident Evil Village",
            imagen: "../assets/resident-evil-village.jpg"
        },
        {
            nombre: "Resident Evil 7",
            imagen: "../assets/resident-evil-7.jpg"
        },
        {
            nombre: "Dying Light",
            imagen: "../assets/dying-light.jpg"
        }
    ];

    const juegosJugados = [
        {
            nombre: "Dying Light",
            tiempo: "2hs",
            imagen: "../assets/dying-light.jpg"
        }
    ];

    return (
        <div className="perfil-container">

            <div className="perfil-panel">

                <div className="usuario-info">

                    <div className="foto-usuario">
                        <img src={user} alt="Foto de usuario" />
                    </div>

                    <div className="datos-usuario">
                        <h2>{usuario.nombre || "Usuario"}</h2>
                        <p>{usuario.email || "Sin descripción"}</p>
                    </div>

                    <div className="opciones-usuario">

                        <button onClick={abrirModal}>
                            Modificar perfil
                        </button>

                        <button>
                            Ver lista de deseados
                        </button>

                        <button onClick={cerrarSesion}>
                            Cerrar sesión
                        </button>

                    </div>

                </div>

                <section className="seccion-perfil">

                    <h3>Comprados recientemente</h3>

                    <div className="galeria-comprados">

                        {juegosComprados.map((juego, index) => (
                            <div className="tarjeta-perfil" key={index}>
                                <img src={juego.imagen} alt={juego.nombre} />
                                <p>{juego.nombre}</p>
                            </div>
                        ))}

                    </div>

                </section>

                <section className="seccion-perfil">

                    <h3>Jugados recientemente</h3>

                    <div className="galeria-jugados">

                        {juegosJugados.map((juego, index) => (
                            <div className="tarjeta-perfil" key={index}>
                                <img src={juego.imagen} alt={juego.nombre} />
                                <p>{juego.nombre}</p>
                                <span>{juego.tiempo}</span>
                            </div>
                        ))}

                    </div>

                </section>

            </div>

            {modalAbierto && (
                <div
                    className="modal-perfil-overlay"
                    onClick={cerrarModal}
                >
                    <div
                        className="modal-perfil"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <h2>Modificar perfil</h2>

                        <form onSubmit={guardarCambios}>

                            <div className="campo-perfil">
                                <label htmlFor="nombrePerfil">
                                    Nombre de usuario
                                </label>

                                <input
                                    id="nombrePerfil"
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    maxLength={50}
                                    required
                                />
                            </div>

                            <div className="campo-perfil">
                                <label htmlFor="emailPerfil">
                                    Correo electrónico
                                </label>

                                <input
                                    id="emailPerfil"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    maxLength={100}
                                    required
                                />
                            </div>

                            {error && (
                                <p className="mensaje-error-perfil">
                                    {error}
                                </p>
                            )}

                            <div className="acciones-perfil">

                                <button
                                    type="button"
                                    className="btn-cancelar-perfil"
                                    onClick={cerrarModal}
                                    disabled={cargando}
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    className="btn-guardar-perfil"
                                    disabled={cargando}
                                >
                                    {cargando ? "Guardando..." : "Guardar cambios"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}
