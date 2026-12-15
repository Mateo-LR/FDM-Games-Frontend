import "../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { iniciarSesion } from "../api/auth";

export default function Login() {

    const [nombre, setNombre] = useState('');
    const [pass, setPass] = useState('');

    const navigate = useNavigate();

    async function manejarSubmit(e) {
        e.preventDefault();

        try {
            // Enviar los datos al backend
            const datos = await iniciarSesion(nombre, pass);

            // Guardar el token de autenticación
            localStorage.setItem('token', datos.token);

            // Guardar los datos del usuario
            localStorage.setItem(
                'usuario',
                JSON.stringify(datos.usuario)
            );

            window.dispatchEvent(new Event("authChange"));
            
            alert('¡Bienvenido a FDM Games!');

            // Redirigir al catálogo
            navigate('/catalogo');

        } catch (error) {
            console.error(
                'Error al iniciar sesión:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.mensaje ||
                'No se pudo iniciar sesión'
            );
        }
    }

    return (
        <div className="login-container">
            <div className="form-login">

                <h2>Login</h2>

                <form onSubmit={manejarSubmit}>
                    <div className="campo">
                        <label>Nombre de usuario</label>
                        <input
                            type="text"
                            placeholder="Pepito12345"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label>Contraseña</label>
                        <input
                            type="password"
                            placeholder="pepito_12345"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            required
                        />

                        <span className="ojo">◉</span>
                    </div>

                    <button type="submit" className="btn-login">
                        Login
                    </button>

                    <button
                        type="button"
                        className="btn-google"
                    >
                        <span className="google-icon">G</span>
                        Iniciar sesión con Google
                    </button>

                </form>

                <div className="redireccion">

                    <span>¿Todavía no tenés cuenta?</span>

                    <Link to="/registro" className="redir-reg">
                        Registrate acá
                    </Link>

                </div>

            </div>

            <div className="login-img"></div>

        </div>
    );
}