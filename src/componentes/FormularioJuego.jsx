
import { useEffect, useState } from "react";
import "../styles/FormularioJuego.css";

export default function FormularioJuego({
    juego,
    onGuardar,
    onCancelar,
    onEliminar
}) {

    const [formulario, setFormulario] = useState({
        titulo: "",
        descripcion: "",
        precio: "",
        saga: "",
        categorias: [],
        tipos: [],
        portada: "",
        banner: ""
    });

    const [nuevaCategoria, setNuevaCategoria] = useState("");
    const [nuevoTipo, setNuevoTipo] = useState("");

    const [archivoPortada, setArchivoPortada] = useState(null);
    const [archivoBanner, setArchivoBanner] = useState(null);

    const [previewPortada, setPreviewPortada] = useState("");
    const [previewBanner, setPreviewBanner] = useState("");

    const [errores, setErrores] = useState({});

    const validar = () => {
        const nuevos = {};
        if (!previewPortada) {
            nuevos.portada = "La portada es obligatoria";
        }
        if (!previewBanner) {
            nuevos.banner = "El banner es obligatorio";
        }
        setErrores(nuevos);
        return Object.keys(nuevos).length === 0;
    };

    useEffect(() => {
        if (juego) {
            const categorias = Array.isArray(juego.Categoria)
                ? juego.Categoria
                : juego.Categoria
                    ? [juego.Categoria]
                    : [];

            const tipos = Array.isArray(juego.Tipo)
                ? juego.Tipo
                : juego.Tipo
                    ? [juego.Tipo]
                    : [];

            setFormulario({
                titulo: juego.Titulo || "",
                descripcion: juego.DescJuego || "",
                precio: juego.Precio ?? "",
                saga: juego.Saga || "",
                categorias,
                tipos,
                portada: juego.Portada || "",
                banner: juego.Banner || ""
            });

            setPreviewPortada(juego.Portada || "");
            setPreviewBanner(juego.Banner || "");

        } else {
            setFormulario({
                titulo: "",
                descripcion: "",
                precio: "",
                saga: "",
                categorias: [],
                tipos: [],
                portada: "",
                banner: ""
            });

            setPreviewPortada("");
            setPreviewBanner("");
        }

        setArchivoPortada(null);
        setArchivoBanner(null);
        setNuevaCategoria("");
        setNuevoTipo("");

    }, [juego]);

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormulario(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const agregarCategoria = () => {
        const categoria = nuevaCategoria.trim();

        if (
            categoria &&
            !formulario.categorias.includes(categoria)
        ) {
            setFormulario(prev => ({
                ...prev,
                categorias: [...prev.categorias, categoria]
            }));
        }

        setNuevaCategoria("");
    };

    const eliminarCategoria = (categoria) => {
        setFormulario(prev => ({
            ...prev,
            categorias: prev.categorias.filter(c => c !== categoria)
        }));
    };

    const agregarTipo = () => {
        const tipo = nuevoTipo.trim();

        if (tipo && !formulario.tipos.includes(tipo)) {
            setFormulario(prev => ({
                ...prev,
                tipos: [...prev.tipos, tipo]
            }));
        }

        setNuevoTipo("");
    };

    const eliminarTipo = (tipo) => {
        setFormulario(prev => ({
            ...prev,
            tipos: prev.tipos.filter(t => t !== tipo)
        }));
    };

    const manejarPortada = (e) => {
        const archivo = e.target.files[0];

        if (archivo) {
            setArchivoPortada(archivo);
            setPreviewPortada(URL.createObjectURL(archivo));
            setErrores(prev => ({ ...prev, portada: undefined }));
        }
    };

    const manejarBanner = (e) => {
        const archivo = e.target.files[0];

        if (archivo) {
            setArchivoBanner(archivo);
            setPreviewBanner(URL.createObjectURL(archivo));
            setErrores(prev => ({ ...prev, banner: undefined }));
        }
    };

        
    const manejarSubmit = (e) => {
        e.preventDefault();
        if (!validar()) return;
        const datos = new FormData();
        datos.append("Titulo", formulario.titulo);
        datos.append("DescJuego", formulario.descripcion);
        datos.append("Precio", Number(formulario.precio));
        datos.append("Saga", formulario.saga);
        datos.append("Categoria", JSON.stringify(formulario.categorias));
        datos.append("Tipo", JSON.stringify(formulario.tipos));
        datos.append("Portada", formulario.portada || "");
        datos.append("Banner", formulario.banner || "");
        if (archivoPortada) {
            datos.append("portada", archivoPortada);
        }

         if (archivoBanner) {
            datos.append("banner", archivoBanner);
         }

        onGuardar(datos);
    };

    const manejarEliminar = () => {
        if (onEliminar && juego) {
            onEliminar(juego.idJuego);
        }
    };

    const obtenerRutaImagen = (ruta) => {
    if (!ruta) return "";

    if (ruta.startsWith("http") || ruta.startsWith("blob:")) {
        return ruta;
    }

    return `http://localhost:3000${ruta}`;
};

    return (
        <div className="formulario-juego">

            <form onSubmit={manejarSubmit}>
                <h2>
                    {juego ? "Editar Juego" : "Crear Juego"}
                </h2>
                <div className="campo-formulario">
                    <label>Título</label>

                    <input
                        type="text"
                        name="titulo"
                        placeholder="Nombre del videojuego"
                        value={formulario.titulo}
                        onChange={manejarCambio}
                        required
                    />
                </div>
                <div className="campo-formulario">
                    <label>Descripción</label>

                    <textarea
                        name="descripcion"
                        placeholder="Descripción del videojuego"
                        value={formulario.descripcion}
                        onChange={manejarCambio}
                    />
                </div>
                <div className="fila-formulario">

                    <div className="campo-formulario">
                        <label>Precio</label>
                        <input
                            type="number"
                            name="precio"
                            min="0"
                            placeholder="Precio"
                            value={formulario.precio}
                            onChange={manejarCambio}
                            required
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Saga</label>
                        <input
                            type="text"
                            name="saga"
                            placeholder="Saga"
                            value={formulario.saga}
                            onChange={manejarCambio}
                        />
                    </div>

                </div>
                <div className="campo-formulario">
                    <label>Categoría</label>
                    <div className="etiquetas">

                        {formulario.categorias.map((categoria) => (
                            <span className="etiqueta" key={categoria}>
                                {categoria}
                                <button
                                    type="button"
                                    onClick={() => eliminarCategoria(categoria)}
                                >
                                    ×
                                </button>
                            </span>
                        ))}

                        <input
                            className="input-etiqueta"
                            value={nuevaCategoria}
                            onChange={(e) => setNuevaCategoria(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    agregarCategoria();
                                }
                            }}
                            placeholder="Nueva categoría"
                        />

                        <button
                            type="button"
                            className="btn-agregar"
                            onClick={agregarCategoria}
                        >
                            +
                        </button>

                    </div>
                </div>
                <div className="campo-formulario">
                    <label>Tipo</label>

                    <div className="etiquetas">

                        {formulario.tipos.map((tipo) => (
                            <span className="etiqueta" key={tipo}>
                                {tipo}

                                <button
                                    type="button"
                                    onClick={() => eliminarTipo(tipo)}
                                >
                                    ×
                                </button>
                            </span>
                        ))}

                        <input
                            className="input-etiqueta"
                            value={nuevoTipo}
                            onChange={(e) => setNuevoTipo(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    agregarTipo();
                                }
                            }}
                            placeholder="Nuevo tipo"
                        />

                        <button
                            type="button"
                            className="btn-agregar"
                            onClick={agregarTipo}
                        >
                            +
                        </button>

                    </div>
                </div>
                <div className="campo-formulario">
                    <label>Portada</label>

                    <div className="archivo-contenedor">

                        <div className="preview-portada">
                            {previewPortada ? (
                                <div className="preview-portada">
                                    {previewPortada ? (
                                        <img
                                            src={obtenerRutaImagen(previewPortada)}
                                            alt="Vista previa de portada"
                                        />
                                    ) : (
                                        <span>Sin imagen</span>
                                    )}
                                </div>
                            ) : (
                                <span>Sin imagen</span>
                            )}
                        </div>

                        <label className="btn-archivo">
                            Subir archivo

                            <input
                                type="file"
                                accept="image/*"
                                onChange={manejarPortada}
                                hidden
                            />
                        </label>

                    </div>
                </div>
                <div className="campo-formulario">
                    <label>Banner <span className="obligatorio">*</span></label>

                    <div className="preview-banner">
                        {previewBanner ? (
                            <div className="preview-banner">
                                {previewBanner ? (
                                    <img
                                        src={obtenerRutaImagen(previewBanner)}
                                        alt="Vista previa de portada"
                                    />
                                ) : (
                                    <span>Sin imagen</span>
                                )}
                            </div>
                        ) : (
                            <span>Sin imagen</span>
                        )}
                        {errores.banner && <p className="mensaje-error">{errores.banner}</p>}
                    </div>

                    <label className="btn-archivo">
                        Subir archivo

                        <input
                            type="file"
                            accept="image/*"
                            onChange={manejarBanner}
                            hidden
                        />
                    </label>
                </div>

                <div className="botones-formulario">

                    {juego && (
                        <button
                            type="button"
                            className="btn-eliminar"
                            onClick={manejarEliminar}
                        >
                            Eliminar juego
                        </button>
                    )}

                    <div className="acciones-formulario">

                        <button
                            type="button"
                            className="btn-cancelar"
                            onClick={onCancelar}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btn-guardar"
                        >
                            {juego ? "Guardar Cambios" : "Crear Juego"}
                        </button>

                    </div>

                </div>

            </form>

        </div>
    );
}
