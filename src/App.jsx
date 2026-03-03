import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";

// Componente menu simples
function Menu() {
  return (
    <nav style={{ display: "flex", gap: "15px", padding: "15px", backgroundColor: "#f0f0f0", borderBottom: "2px solid #ccc" }}>
      {/* usei link em vez de <a> pra pagina n carrega*/}
      <Link to="/">Home</Link>
      <Link to="/sobre">Sobre</Link>
      <Link to="/contato">Contato</Link>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* o menu fica fora das routes para aparecer em todas as paginas */}
      <Menu />
      
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}