import './styles/App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './componentes/Home'
import Catalogo from './componentes/Catalogo'
import Biblioteca from './componentes/Biblioteca'
import Nav from './componentes/Nav'
import Footer from './componentes/Footer'
import Login from './componentes/Login'
import Registro from './componentes/Registro'
import DetalleJuego from './componentes/DetalleJuego'
import PerfilUsuario from './componentes/PerfilUsuario'
import SobreNosotros from './componentes/SobreNosotros'
import Actualizaciones from './componentes/Actualizaciones'



function App() {
  return (
   <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/detallejuego/:id" element={<DetalleJuego />} />
          <Route path="/perfilusuario" element={<PerfilUsuario />} />
          <Route path="/sobrenosotros" element={<SobreNosotros />} />
          <Route path="/actualizaciones" element={<Actualizaciones />} />
        </Routes>
        <Footer />
      </BrowserRouter>
   </>
   
  )
}

export default App
