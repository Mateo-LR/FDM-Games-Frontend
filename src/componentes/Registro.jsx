import { useState } from "react";
import "../styles/Registro.css";
import { Link } from "react-router-dom";
import { registrar } from "../api/auth";

export default function Registro() {
    
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    
    async function manejarSubmit(e) {
        e.preventDefault();

        try{
            const datos = await registrar(nombre,email,pass)
            console.log('Datos enviados')
        }
        catch (error) {
            console.error(
                'Error al registrar:',
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.mensaje ||
                'No se pudo registrar el usuario'
            );
        }
        
    };

    return (
        <div className="registro-container">

            <div className="registro-img"></div>

            <div className="form-registro">

                <h2>Registro</h2>

                <form onSubmit={manejarSubmit}>

                    <div className="campo">
                        <label>
                            Nombre de usuario
                        </label>
                        <input 
                            type="text"
                            name="nombre"
                            placeholder="Usuario1"
                            value={nombre}
                            onChange={(e) =>setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label>
                            Correo electrónico
                        </label>
                        <input 
                            type="email"
                            name="mail"
                            placeholder="usuario1@gmail.com"
                            value={email}
                            onChange={(e) =>setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label>
                            Crear contraseña
                        </label>

                        <div className="input-password">
                            <input 
                                type="password"
                                name="contraseña"
                                placeholder="123456"
                                value={pass}
                                onChange={(e) =>setPass(e.target.value)}
                                required
                            />
                            <span className="ojo">◉</span>
                        </div>
                    </div>

                    <button type="submit" className="btn-registro">
                        Registrarse
                    </button>

                </form>

                <div className="redireccion">
                    <span>Ya tenés cuenta?</span>
                    <Link to="/login" className="redir-reg">
                        Inicia sesión
                    </Link>
                </div>

            </div>

        </div>
    );
}
