import { Link } from "react-router-dom";
import "./Footer.css";
 
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
 
        {/* BLOCO 1 - SOBRE */}
        <div className="footer-section sobre">
          <h2>Sobre a Cafeteria Aroma</h2>
          <p>
            Fundada em 2010, a Cafeteria Aroma é um espaço acolhedor que combina
            cafés artesanais de alta qualidade com lanches deliciosos e sucos
            naturais. Nossa missão é proporcionar momentos de prazer e conforto,
            com ingredientes frescos e um atendimento caloroso.
          </p>
        </div>
 
        {/* BLOCO 2 - CONTATO */}
        <div className="footer-section">
          <h2>Contato</h2>
          <p>Email: contato@cafeteriaaroma.com</p>
          <p>Telefone: (11) 1234-5678</p>
          <p>WhatsApp: (11) 98765-4321</p>
        </div>
 
 
        {/* BLOCO 3 - ENDEREÇO */}
        <div className="footer-section">
          <h2>Rua Batista de Carvalho</h2>
          <p>Quadra 1-1</p>
          <p>Bauru, SP, 14100-001</p>
        </div>
 
        {/* BLOCO 4 - HORÁRIO */}
        <div className="footer-section">
          <h2>Horário de Funcionamento</h2>
          <p>Segunda a Sexta: 7h às 20h</p>
          <p>Sábado: 8h às 18h</p>
          <p>Domingo: 9h às 14h</p>
        </div>
 
        {/* BLOCO 5 - REDES SOCIAIS */}
        <div className="footer-section redes">
          <h2>Siga-nos</h2>
          <div className="social-links">
            <a href="https://facebook.com/cafeteriaaroma">Facebook</a>
            <a href="https://instagram.com/cafeteriaaroma">Instagram</a>
            <a href="https://twitter.com/cafeteriaaroma">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}