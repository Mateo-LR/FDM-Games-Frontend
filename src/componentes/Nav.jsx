import { useState, useEffect } from "react";

import "../styles/Nav.css";
import Logo from "../assets/Logo-fdm.png";
import { Link } from "react-router-dom";

export default function Nav() {

    const [autenticado, setAutenticado] = useState(
        Boolean(localStorage.getItem("token"))
    );

    useEffect(() => {

        function actualizarAutenticacion() {
            setAutenticado(Boolean(localStorage.getItem("token")));
        }

        window.addEventListener("authChange", actualizarAutenticacion);

        return () => {
            window.removeEventListener("authChange", actualizarAutenticacion);
        };

    }, []);

    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                <img src={Logo} alt="Logo de FDM Games" />
                <h1>FDM Games</h1>
            </Link>

            <div className="links">
                <Link to="/catalogo" className="link-nav">
                    Catálogo
                </Link>

                <div className="separador-nav"></div>

                <Link to="/biblioteca" className="link-nav">
                    Biblioteca
                </Link>
            </div>

            <div className="botones">

                <div className="busqueda">
                    <input type="text" placeholder="Buscar juego..." />
                </div>

                {autenticado ? (
                    <>
                        <Link
                            to="/carrito"
                            className="boton-icono"
                            title="Carrito"
                            aria-label="Carrito"
                        >
                            🛒
                        </Link>

                        <Link
                            to="/perfilusuario"
                            className="boton-icono"
                            title="Mi perfil"
                            aria-label="Mi perfil"
                        >
                            👤
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/registro" className="boton-icono">
                            Registrarse
                        </Link>

                        <Link to="/login" className="boton-icono">
                            Login
                        </Link>
                    </>
                )}

            </div>

        </nav>
    );
}