import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./cabecalho/Header";
import Home from "./paginas/Home";
import Menu from "./paginas/Menu";
import Sobre from "./paginas/Sobre";
import Contato from "./paginas/Contato";
import Footer from "./rodape/Footer";

import "./index.css";

function App() {
  return (
    <Router>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </div>
      
      <Footer /> 

    </Router>
  );
}

export default App;
