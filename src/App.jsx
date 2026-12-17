
import './styles/App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { agregarAlCarrito } from "./api/carrito";
import Home from './componentes/Home';
import Catalogo from './componentes/Catalogo';
import Biblioteca from './componentes/Biblioteca';
import Nav from './componentes/Nav';
import Footer from './componentes/Footer';
import Login from './componentes/Login';
import Registro from './componentes/Registro';
import DetalleJuego from './componentes/DetalleJuego';
import PerfilUsuario from './componentes/PerfilUsuario';
import SobreNosotros from './componentes/SobreNosotros';
import Actualizaciones from './componentes/Actualizaciones';
import Carrito from './componentes/Carrito';

function App() {

    async function agregarJuego(idJuego){
        try {
            await agregarAlCarrito(idJuego);
            alert("Juego agregado al carrito");
        } catch (error) {
            console.error("Error al agregar al carrito:", error);
            alert(
                error.response?.data?.mensaje ||
                "No se pudo agregar el juego al carrito"
            );
        }
    };

    return (
        <BrowserRouter>
            <Nav />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalogo />} />
                <Route
                    path="/biblioteca"
                    element={<Biblioteca />}
                />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route
                    path="/detallejuego/:id"
                    element={
                        <DetalleJuego
                            onAgregarCarrito={agregarJuego}
                        />
                    }
                />
                <Route path="/perfilusuario" element={<PerfilUsuario />} />
                <Route path="/sobrenosotros" element={<SobreNosotros />} />
                <Route path="/actualizaciones" element={<Actualizaciones />} />
                <Route
                    path="/carrito"
                    element={<Carrito />}
                />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
