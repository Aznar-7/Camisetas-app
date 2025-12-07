import React from 'react'
import './Footer.css'
import logoAGV from '../../assets/Logo_sin_fondo.png'
import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className='footer-custom'>
            <div className='container'>
                <div className='row'>
                    {/* COLUMNA 1: MARCA Y REDES */}
                    <div className="col-lg-4 col-md-6 mb-4">
                        <a href="/" className="d-block mb-3">
                            <img src={logoAGV} alt="Camisetas AGV" className="footer-logo" />
                        </a>
                        <p className='footer-text'>
                            La tienda n.º 1 en camisetas de fútbol. Calidad oficial, envíos rápidos y la pasión de siempre. Viste la historia.
                        </p>
                        <div className='social-icons'>
                            <a href="#" className="social-btn"><i className="bi bi-instagram">Ig</i></a>
                            <a href="#" className="social-btn"><i className="bi bi-twitter-x">X</i></a>
                            <a href="#" className="social-btn"><i className="bi bi-facebook">Fb</i></a>
                        </div>
                    </div>

                    {/* COLUMNA 2: TIENDA */}
                    <div className="col-lg-2 col-md-3 col-6 mb-4">
                        <h5 className='footer-title'>Tienda</h5>
                        <ul className='List-unstyled'>
                            <li><Link to="/category/ligas-europeas">Ligas Europeas</Link></li>
                            <li><Link to="/category/selecciones">Selecciones</Link></li>
                            <li><Link to="/category/retro">Retro <span className="badge-mini">HOT</span></Link></li>
                            <li><Link to="/category/ninos">Niños</Link></li>
                        </ul>
                    </div>

                    {/* COLUMNA 3: AYUDA */}
                    {/* COLUMNA 3: AYUDA */}
                    <div className="col-lg-2 col-md-3 col-6 mb-4">
                        <h5 className="footer-title">Ayuda</h5>
                        <ul className="list-unstyled">
                            <li><a href="#">Seguimiento</a></li>
                            <li><a href="#">Envíos y Devoluciones</a></li>
                            <li><a href="#">Guía de Talles</a></li>
                            <li><a href="#">Contacto</a></li>
                        </ul>
                    </div>

                    {/* COLUMNA 4: NEWSLETTER */}
                    <div className="col-lg-4 col-md-12 mb-4">
                        <h5 className="footer-title">Unite al Club</h5>
                        <p className="footer-text small">Recibí ofertas exclusivas y lanzamientos antes que nadie.</p>
                        <form className="footer-form">
                            <input type="email" className="form-control" placeholder="Tu email..." />
                            <button className="btn btn-subscribe" type="button">Suscribirse</button>
                        </form>
                    </div>

                </div>

                <hr className="footer-divider" />

                {/* BOTTOM FOOTER: COPYRIGHT Y PAGOS */}
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start">
                        <p className="copyright mb-0">© 2025 Camisetas AGV. Todos los derechos reservados.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <div className="payment-methods">
                            {/* Simulamos badges de pago con CSS */}
                            <span className="pay-badge">VISA</span>
                            <span className="pay-badge">MASTER</span>
                            <span className="pay-badge">MP</span>
                            <span className="pay-badge crypto">USDT</span>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    )
}
