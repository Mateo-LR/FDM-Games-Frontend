import { useState } from "react";
import "../styles/Biblioteca.css";

export default function Biblioteca({ juegos = [], onToggleFavorito }) {

    const [soloFavoritos, setSoloFavoritos] = useState(false);
    const [categoria, setCategoria] = useState("Todas");
    const [orden, setOrden] = useState("todos");

    const categorias = [
        "Todas",
        ...new Set(juegos.map(juego => juego.categoria).filter(Boolean))
    ];

    const juegosFiltrados = juegos
        .filter(juego => {
            const coincideFavorito = !soloFavoritos || juego.favorito;
            const coincideCategoria =
                categoria === "Todas" || juego.categoria === categoria;

            return coincideFavorito && coincideCategoria;
        })
        .sort((a, b) => {
            if (orden === "az") {
                return a.nombre.localeCompare(b.nombre);
            }

            if (orden === "za") {
                return b.nombre.localeCompare(a.nombre);
            }

            return 0;
        });

    return (
        <main className="biblioteca">

            <div className="biblioteca-overlay">

                <header className="biblioteca-header">
                    <div>
                        <h1>Mi biblioteca</h1>
                        <p>Todos tus juegos en un solo lugar</p>
                    </div>

                    <span className="contador-juegos">
                        {juegosFiltrados.length} juegos
                    </span>
                </header>

                <section className="biblioteca-contenido">

                    <div className="biblioteca-filtros">

                        <button
                            className={`filtro-favoritos ${soloFavoritos ? "activo" : ""}`}
                            onClick={() => setSoloFavoritos(!soloFavoritos)}
                        >
                            <span>♥</span>
                            Favoritos
                        </button>

                        <div className="filtro-select">
                            <select
                                value={categoria}
                                onChange={(e) => setCategoria(e.target.value)}
                            >
                                {categorias.map(cat => (
                                    <option key={cat} value={cat}>
                                        {cat === "Todas" ? "Categoría" : cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="filtro-select">
                            <select
                                value={orden}
                                onChange={(e) => setOrden(e.target.value)}
                            >
                                <option value="todos">Todos los juegos</option>
                                <option value="az">Nombre: A - Z</option>
                                <option value="za">Nombre: Z - A</option>
                            </select>
                        </div>

                    </div>

                    <div className="biblioteca-grid">

                        {juegosFiltrados.length > 0 ? (

                            juegosFiltrados.map(juego => (

                                <article className="juego-card" key={juego.id}>

                                    <div className="juego-portada">

                                        <img
                                            src={juego.imagen}
                                            alt={juego.nombre}
                                        />

                                        <button
                                            className={`boton-corazon ${juego.favorito ? "favorito" : ""}`}
                                            onClick={() => onToggleFavorito?.(juego.id)}
                                            aria-label="Cambiar favorito"
                                        >
                                            ♥
                                        </button>

                                        <div className="portada-overlay">
                                            <span>{juego.categoria}</span>
                                        </div>

                                    </div>

                                    <h3>{juego.nombre}</h3>

                                </article>

                            ))

                        ) : (

                            <div className="biblioteca-vacia">
                                <span>♥</span>
                                <h2>No hay juegos para mostrar</h2>
                                <p>Probá cambiar los filtros de tu biblioteca.</p>
                            </div>

                        )}

                    </div>

                </section>

            </div>

        </main>
    );
}
