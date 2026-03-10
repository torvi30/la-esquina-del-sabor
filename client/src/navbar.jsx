import logo from "./assets/logo.png";

function Navbar({ cantidadPedido = 0, onOpenCart }) {
  return (
    <nav className="main-navbar">
      <div className="navbar-brand">
        <img src={logo} alt="logo" className="navbar-logo" />
        <h2>La Esquina del Sabor</h2>
      </div>

      <div className="navbar-links">
        <a href="#inicio">Inicio</a>
        <a href="#productos">Productos</a>
        <a href="#combos">Combos</a>
        <a href="#contacto">Contacto</a>
        <a href="#acerca">Acerca</a>

        <button className="pedido-nav-btn" onClick={onOpenCart}>
          Pedido ({cantidadPedido})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;