import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from "motion/react";
import logoAGV from '../../assets/Logo_sin_fondo.png';
import { useCart } from '../../Context/CartContext';

export const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation(); 
    const [searchTerm, setSearchTerm] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { getTotalItems, toggleCart } = useCart();

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?q=${searchTerm}`);
            setSearchTerm('');
            setIsMenuOpen(false);
        }
    };

    const navLinkBase = "relative text-sm font-bold tracking-wide transition-colors duration-300 no-underline py-2";

    const navbarClasses = isScrolled || !isHome
        ? "bg-[#020617] backdrop-blur-xl border-b border-white/10 py-3 shadow-lg"
        : "bg-transparent border-b border-transparent py-6";

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${navbarClasses}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                
                {/* --- LOGO --- */}
                <Link to="/" className="flex items-center gap-3 group shrink-0 no-underline z-50">
                    <img 
                        src={logoAGV} 
                        alt="Logo AGV" 
                        className={`transition-all duration-300 ${isScrolled || !isHome ? 'h-12' : 'h-16'} w-auto group-hover:scale-105 drop-shadow-md`} 
                    />
                    <div className="flex flex-col">
                        <span className="text-white font-black text-xl tracking-tighter leading-none hidden sm:block">
                            AGV<span className="text-accent">.</span>STORE
                        </span>
                    </div>
                </Link>

                {/* --- MENÚ DESKTOP (Central) --- */}
                <div className="hidden lg:flex items-center space-x-8">
                    {[
                        { name: 'Inicio', path: '/' },
                        { name: 'Europeas', path: '/category/ligas-europeas' },
                        { name: 'Argentina', path: '/category/liga-argentina' },
                        { name: 'Selecciones', path: '/category/selecciones' },
                    ].map((item) => (
                        <NavLink 
                            key={item.name} 
                            to={item.path} 
                            className={({ isActive }) => 
                                `${navLinkBase} ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {item.name}
                                    {isActive && (
                                        <motion.div 
                                            layoutId="navIndicator"
                                            className="absolute -bottom-px left-0 right-0 h-[2px] bg-accent shadow-[0_0_10px_rgba(255,122,26,0.5)]"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                    
                    <NavLink to="/category/retro" className="relative group no-underline">
                        <span className="text-white font-bold text-sm tracking-wide group-hover:text-highlight transition-colors">
                            RETRO
                        </span>
                        <span className="absolute -top-3 -right-6 bg-highlight text-[#020617] text-[9px] font-black px-1.5 py-0.5 rounded transform scale-75 group-hover:scale-100 transition-transform">
                            NEW
                        </span>
                    </NavLink>
                </div>

                {/* --- ACCIONES (Derecha) --- */}
                <div className="flex items-center gap-3">
                    
                    {/* ICONO TRACKING */}
                    <Link to="/tracking" className="hidden md:flex items-center justify-center p-2 text-slate-300 hover:text-accent transition-colors" title="Seguir Envío">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-[10px] font-bold ml-1 uppercase hidden xl:block">Tracking</span>
                    </Link>

                    <div className="h-6 w-[1px] bg-white/10 hidden md:block mx-1"></div>

                    {/* SEARCH */}
                    <form onSubmit={handleSearch} className="hidden md:flex items-center relative group">
                        <motion.div 
                            initial={false}
                            className={`flex items-center bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all duration-300 focus-within:bg-white/10 focus-within:border-accent/50 ${
                                searchTerm ? 'w-56' : 'w-40 hover:w-48'
                            }`}
                        >
                            <span className="pl-3 text-slate-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            </span>
                            <input 
                                type="text" 
                                className="bg-transparent text-white text-xs px-2 py-2.5 outline-none w-full placeholder:text-slate-500"
                                placeholder="Buscar..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </motion.div>
                    </form>

                    {/* CART */}
                    <button onClick={toggleCart} className="relative group p-2 rounded-full hover:bg-white/5 transition-colors border-none bg-transparent cursor-pointer">
                        <svg className="w-6 h-6 text-white group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        
                        <AnimatePresence>
                            {getTotalItems() > 0 && (
                                <motion.span 
                                    initial={{ scale: 0 }} 
                                    animate={{ scale: 1 }} 
                                    exit={{ scale: 0 }}
                                    className="absolute top-0 right-0 bg-accent text-white text-[10px] font-black h-4 w-4 flex items-center justify-center rounded-full shadow-lg shadow-accent/40"
                                >
                                    {getTotalItems()}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>

                    {/* MOBILE TOGGLE */}
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)} 
                        className="lg:hidden text-white p-2 border-none bg-transparent focus:outline-none"
                    >
                        <div className="flex flex-col gap-1.5 items-end">
                            <motion.span animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }} className="w-6 h-0.5 bg-white origin-center" />
                            <motion.span animate={{ opacity: isMenuOpen ? 0 : 1 }} className="w-4 h-0.5 bg-white" />
                            <motion.span animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }} className="w-6 h-0.5 bg-white origin-center" />
                        </div>
                    </button>
                </div>
            </div>

            {/* MENÚ MÓVIL */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-full left-0 w-full bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden shadow-2xl"
                    >
                        <div className="flex flex-col p-6 space-y-6">
                            {[
                                { name: 'Inicio', path: '/' },
                                { name: 'Europeas', path: '/category/ligas-europeas' },
                                { name: 'Argentina', path: '/category/liga-argentina' },
                                { name: 'Selecciones', path: '/category/selecciones' },
                                { name: 'Retro', path: '/category/retro', special: true },
                                { name: 'Seguir Envío', path: '/tracking', icon: true } 
                            ].map((item) => (
                                <Link 
                                    key={item.name}
                                    to={item.path} 
                                    onClick={() => setIsMenuOpen(false)} 
                                    className={`text-lg font-bold flex justify-between items-center no-underline ${
                                        item.special ? 'text-accent' : 
                                        item.icon ? 'text-white bg-white/10 p-4 rounded-xl' : 'text-slate-300'
                                    }`}
                                >
                                    <span className="flex items-center gap-3">
                                        {item.name}
                                        {item.icon && <span className="text-xs bg-accent px-2 rounded text-white">NUEVO</span>}
                                    </span>
                                    <span className="text-white/20">→</span>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};