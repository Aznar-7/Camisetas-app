import './Navbar.css';
import logoAGV from '../../assets/Logo_sin_fondo.png'
import { useCart } from '../../Context/CartContext';

export const Navbar = () => {
    const { getTotalItems, toggleCart } = useCart();

    return (
        <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
            <div className="container-fluid">
                {/* LOGO O NOMBRE DE LA MARCA */}
                <a className="navbar-brand brand-text" href="/">
                    <img src={logoAGV} alt="Logo AGV" className='navbar-logo' />
                    Camisetas<span className="dot">.</span>AGV
                </a>

                {/* BOTÓN HAMBURGUESA (Móvil) */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon custom-toggler"></span>
                </button>

                {/* ENLACES DE NAVEGACIÓN */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto"> {/* mx-auto centra los items */}
                        <li className="nav-item">
                            <a className="nav-link active" href="/">Inicio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Ligas Europeas</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Liga Argentina</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Selecciones</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link retro-link" href="#">Retro <span className="badge-new">HOT</span></a>
                        </li>
                    </ul>

                    {/*Barra de busqueda */}
                    <form className="d-flex me-4 search-form" role="search">
                        <input
                            className="form-control me-2 search-input"
                            type="search"
                            placeholder="Buscar..."
                            aria-label="Buscar"
                        />
                        <button className='btn search-btn' type='submit' aria-label="Buscar">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </form>

                    {/* CARRITO Y LOGIN */}
                    <div className="d-flex align-items-center gap-3">
                        <button className="btn btn-login">Ingresar</button>
                        <div className="cart-icon" onClick={toggleCart}>
                            🛒 <span className="cart-count">{getTotalItems()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;