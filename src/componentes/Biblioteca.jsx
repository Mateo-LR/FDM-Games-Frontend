import { useEffect, useState } from "react";
import { obtenerBiblioteca, modificarFavorito, eliminarJuegoBiblioteca } from "../api/biblioteca";
import "../styles/Biblioteca.css";

const obtenerRutaImagen = (ruta) => {
    if (!ruta) return "/placeholder.png";
    if (ruta.startsWith("http")) return ruta;

    return `http://localhost:3000/${ruta.replace(/^\/+/, "")}`;
};

export default function Biblioteca() {
    const [juegos, setJuegos] = useState([]);
    const [soloFavoritos, setSoloFavoritos] = useState(false);
    const [orden, setOrden] = useState("todos");
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarBiblioteca();
    }, []);

    const cargarBiblioteca = async () => {
        try {
            setCargando(true);

            const respuesta = await obtenerBiblioteca();
            setJuegos(respuesta.juegos || []);

        } catch (error) {
            console.error("Error al cargar biblioteca:", error);
        } finally {
            setCargando(false);
        }
    };

    const toggleFavorito = async (juego) => {
        const nuevoFavorito =
            Number(juego.Favorito) === 1 ? 0 : 1;

        try {
            await modificarFavorito(
                juego.idJuego,
                nuevoFavorito
            );

            setJuegos(anterior =>
                anterior.map(item =>
                    item.idJuego === juego.idJuego
                        ? { ...item, Favorito: nuevoFavorito }
                        : item
                )
            );

        } catch (error) {
            console.error("Error al modificar favorito:", error);
            alert("No se pudo actualizar el favorito");
        }
    };

    const juegosFiltrados = juegos
        .filter(juego =>
            !soloFavoritos ||
            Number(juego.Favorito) === 1
        )
        .sort((a, b) => {
            if (orden === "az") {
                return a.Titulo.localeCompare(b.Titulo);
            }

            if (orden === "za") {
                return b.Titulo.localeCompare(a.Titulo);
            }

            return 0;
        });

    if (cargando) {
        return (
            <main className="biblioteca">
                <div className="biblioteca-overlay">
                    <p>Cargando biblioteca...</p>
                </div>
            </main>
        );
    }

    const eliminarDeBiblioteca = async (idJuego) => {
        const confirmar = window.confirm(
            "¿Querés eliminar este juego de tu biblioteca?"
        );

        if (!confirmar) return;

        try {
            await eliminarJuegoBiblioteca(idJuego);

            setJuegos(anterior =>
                anterior.filter(juego => juego.idJuego !== idJuego)
            );

        } catch (error) {
            console.error("Error al eliminar el juego:", error);

            alert(
                error.response?.data?.mensaje ||
                "No se pudo eliminar el juego de tu biblioteca"
            );
        }
    };
    
    return (
        <main className="biblioteca">

            <div className="biblioteca-overlay">

                <header className="biblioteca-header">

                    <div>
                        <h1>Mi biblioteca</h1>
                        <p>Todos tus juegos en un solo lugar.</p>
                    </div>

                    <span className="contador-juegos">
                        {juegos.length} juegos
                    </span>

                </header>

                <section className="biblioteca-filtros">

                    <button
                        className={`filtro-favoritos ${
                            soloFavoritos ? "activo" : ""
                        }`}
                        onClick={() =>
                            setSoloFavoritos(!soloFavoritos)
                        }
                    >
                        <span>♥</span>
                        Favoritos
                    </button>

                    <div className="filtro-select">

                        <select
                            value={orden}
                            onChange={(e) => setOrden(e.target.value)}
                        >
                            <option value="todos">Ordenar por</option>
                            <option value="az">Nombre A-Z</option>
                            <option value="za">Nombre Z-A</option>
                        </select>

                    </div>

                </section>

                <section className="biblioteca-grid">

                    {juegosFiltrados.length === 0 ? (

                        <div className="biblioteca-vacia">
                            <span>♥</span>

                            <h2>
                                {soloFavoritos
                                    ? "No tenés favoritos"
                                    : "Tu biblioteca está vacía"}
                            </h2>

                            <p>
                                {soloFavoritos
                                    ? "Marcá tus juegos favoritos para encontrarlos acá."
                                    : "Cuando compres un juego, aparecerá en esta sección."}
                            </p>
                        </div>

                    ) : (

                        juegosFiltrados.map(juego => (

                            <article
                                className="juego-card"
                                key={juego.idJuego}
                            >

                                <div className="juego-portada">
                                    <button
                                        className="boton-eliminar-biblioteca"
                                        onClick={() => eliminarDeBiblioteca(juego.idJuego)}
                                        title="Eliminar de mi biblioteca"
                                    >
                                        ✕
                                    </button>
                                    
                                    <img
                                        src={obtenerRutaImagen(juego.Portada)}
                                        alt={juego.Titulo}
                                    />

                                    <button
                                        className={`boton-corazon ${
                                            Number(juego.Favorito) === 1
                                                ? "favorito"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            toggleFavorito(juego)
                                        }
                                        title="Agregar a favoritos"
                                    >
                                        {Number(juego.Favorito) === 1
                                            ? "♥"
                                            : "♡"}
                                    </button>

                                    <div className="portada-overlay">
                                        <span>
                                            {juego.Categoria || "Videojuego"}
                                        </span>
                                    </div>

                                </div>

                                <h3>{juego.Titulo}</h3>

                            </article>

                        ))

                    )}

                </section>

            </div>

        </main>
    );
}
