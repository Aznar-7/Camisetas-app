import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { motion } from "motion/react";
import logoAGV from '../../assets/Logo_sin_fondo.png'
import { ModalTalles } from '../TallesGuideModal/ModalTalles';

// Importamos iconos oficiales
import { FaInstagram, FaTwitter, FaFacebookF, FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { SiMercadopago } from "react-icons/si";

export const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [isSizeModalOpen, setIsSizeModalOpen] = useState(false);

    return (
        <footer className="bg-[#020617] text-white pt-20 pb-10 mt-auto border-t-4 border-highlight relative overflow-hidden">
            
            {/* MODAL DE TALLES INTEGRADO */}
            <ModalTalles isOpen={isSizeModalOpen} onClose={() => setIsSizeModalOpen(false)} />

            {/* Elemento decorativo */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    {/* COLUMNA 1 - MARCA E INFO */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <Link to="/" className="inline-block group w-fit no-underline">
                            <div className="flex items-center gap-4">
                                <img 
                                    src={logoAGV} 
                                    alt="Camisetas AGV" 
                                    // LOGO AUMENTADO: de h-12 a h-20 (80px)
                                    className="h-20 w-auto brightness-0 invert opacity-90 transition-transform duration-300 group-hover:scale-105" 
                                />
                                <div className="flex flex-col">
                                    <span className="font-black text-2xl tracking-tighter text-white leading-none">
                                        AGV<span className="text-accent">.</span>STORE
                                    </span>
                                    <span className="text-xs text-slate-500 font-bold tracking-widest uppercase mt-1">Official Gear</span>
                                </div>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            La tienda n.º 1 en camisetas de fútbol. Calidad oficial, envíos rápidos y la pasión de siempre.
                        </p>
                        
                        {/* REDES SOCIALES CON ICONOS */}
                        <div className="flex gap-3 mt-2">
                            <SocialIcon href="#" icon={<FaInstagram />} color="#E1306C" />
                            <SocialIcon href="#" icon={<FaTwitter />} color="#1DA1F2" />
                            <SocialIcon href="#" icon={<FaFacebookF />} color="#1877F2" />
                        </div>
                    </div>

                    {/* COLUMNA 2 - TIENDA */}
                    <div className="lg:col-span-2 lg:col-start-6">
                        <h5 className="text-white font-black uppercase tracking-widest text-xs mb-6 border-b border-white/10 pb-2 inline-block">Tienda</h5>
                        <ul className="space-y-4 text-sm text-slate-400 font-medium">
                            <li><Link to="/category/ligas-europeas" className="hover:text-highlight transition-colors no-underline">Europeas</Link></li>
                            <li><Link to="/category/liga-argentina" className="hover:text-highlight transition-colors no-underline">Argentina</Link></li>
                            <li><Link to="/category/selecciones" className="hover:text-highlight transition-colors no-underline">Selecciones</Link></li>
                            <li><Link to="/category/retro" className="hover:text-highlight transition-colors text-accent no-underline">Retro Edition</Link></li>
                        </ul>
                    </div>

                    {/* COLUMNA 3 - SOPORTE */}
                    <div className="lg:col-span-2">
                        <h5 className="text-white font-black uppercase tracking-widest text-xs mb-6 border-b border-white/10 pb-2 inline-block">Soporte</h5>
                        <ul className="space-y-4 text-sm text-slate-400 font-medium">
                            <li><Link to="/tracking" className="hover:text-highlight transition-colors no-underline">Seguimiento</Link></li>
                            <li><a href="#" className="hover:text-highlight transition-colors no-underline">Envíos</a></li>
                            <li>
                                <button 
                                    onClick={() => setIsSizeModalOpen(true)}
                                    className="hover:text-highlight transition-colors bg-transparent border-none p-0 cursor-pointer text-inherit font-inherit text-left"
                                >
                                    Talles
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMNA 4 - NEWSLETTER */}
                    <div className="lg:col-span-3">
                        <h5 className="text-white font-black uppercase tracking-widest text-xs mb-4">Newsletter</h5>
                        <form className="flex group shadow-lg shadow-black/20 rounded-lg overflow-hidden" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                className="bg-white/5 border-none text-white text-sm px-4 py-3 outline-none focus:bg-white/10 w-full placeholder-slate-500" 
                                placeholder="tu@email.com" 
                            />
                            <button className="bg-accent text-white font-bold text-xs px-5 hover:bg-orange-600 transition-colors uppercase tracking-wider">
                                Unirse
                            </button>
                        </form>
                    </div>
                </div>

                {/* BOTTOM BAR - PAGOS */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-600 text-xs font-medium">
                        © {currentYear} Camisetas AGV. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-3 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                        <FaCcVisa className="text-3xl text-white" title="Visa" />
                        <FaCcMastercard className="text-3xl text-white" title="Mastercard" />
                        <div className="h-4 w-[1px] bg-white/20 mx-1"></div>
                        <SiMercadopago className="text-2xl text-[#009EE3]" title="Mercado Pago" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

// Componente helper para iconos sociales
const SocialIcon = ({ href, icon, color }) => (
    <motion.a 
        href={href}
        whileHover={{ y: -3, backgroundColor: color, color: 'white', borderColor: color }}
        className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 transition-all border border-white/10 text-lg"
    >
        {icon}
    </motion.a>
);

export default Footer;