import './Navbar.css';
import logoAGV from '../../assets/Logo_sin_fondo.png'
import { useCart } from '../../Context/CartContext';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const Navbar = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const { getTotalItems, toggleCart } = useCart();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?q=${searchTerm}`); // Redirige a la ruta de búsqueda
            setSearchTerm('');

            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    };


return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
        <div className="container-fluid">
            {/* LOGO O NOMBRE DE LA MARCA */}
            <Link className="navbar-brand brand-text" to="/">
                <img src={logoAGV} alt="Logo AGV" className='navbar-logo' />
                Camisetas<span className="dot">.</span>AGV
            </Link>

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
                        <NavLink end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/">Inicio</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/category/ligas-europeas">Ligas Europeas</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/category/liga-argentina">Liga Argentina</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/category/selecciones">Selecciones</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className={({isActive}) => isActive ? 'nav-link active retro-link' : 'nav-link retro-link'} to="/category/retro">
                          Retro <span className="badge-new">HOT</span>
                        </NavLink>
                    </li>
                </ul>

                {/*Barra de busqueda */}
                <form className="d-flex me-4 search-form" role="search" onSubmit={handleSearch}>
                    <input
                        className="form-control me-2 search-input"
                        type="search"
                        placeholder="Buscar..."
                        aria-label="Buscar"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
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