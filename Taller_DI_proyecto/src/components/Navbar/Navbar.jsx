import "./Navbar.css";
const Navbar = () => {
    return (
    <nav className="navbar">
        <div className="navbar-logo">Heladeria EPN</div>
        <ul className="navbar-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#contacto">Contacto</a></li>
        </ul>
    </nav>

    );

};

export default Navbar;