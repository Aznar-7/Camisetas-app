import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FaRocket, FaFlag } from "react-icons/fa"; // Usamos iconos de react-icons

export const NotFound = () => {
    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden">
            
            {/* --- FONDO ANIMADO --- */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Orbes de luz */}
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FF7A1A]/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#1EAE98]/10 rounded-full blur-[120px]" />
                
                {/* Patrón Táctico (Grid) */}
                <div 
                    className="absolute inset-0 opacity-[0.03]" 
                    style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative"
                >
                    {/* TEXTO GIGANTE DE FONDO */}
                    <h1 className="text-[120px] md:text-[220px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/5 to-transparent select-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full -z-10 blur-sm">
                        404
                    </h1>

                    {/* ICONO CENTRAL */}
                    <div className="inline-flex relative mb-8">
                        <motion.div 
                            animate={{ rotate: [0, -10, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                            className="w-24 h-24 bg-gradient-to-br from-[#FF7A1A] to-[#ff9a4d] rounded-3xl flex items-center justify-center shadow-lg shadow-orange-500/20 text-white text-4xl transform -rotate-6 border border-white/10"
                        >
                            <FaFlag />
                        </motion.div>
                        <div className="absolute -top-2 -right-2 bg-white text-[#020617] text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                            Offside
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
                        Fuera de Juego
                    </h2>
                    
                    <p className="text-slate-400 text-lg max-w-md mx-auto mb-10 leading-relaxed font-medium">
                        La jugada fue anulada por el VAR. <br className="hidden md:block"/>
                        La página que buscas no existe o fue movida a otra posición.
                    </p>

                    {/* BOTONES */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link 
                            to="/" 
                            className="w-full sm:w-auto bg-white text-[#020617] hover:bg-slate-200 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-[0.15em] transition-all active:scale-95 no-underline shadow-xl shadow-white/5"
                        >
                            Volver a la Cancha
                        </Link>
                        
                        <Link 
                            to="/category/ligas-europeas" 
                            className="w-full sm:w-auto bg-white/5 border border-white/10 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-[0.15em] transition-all active:scale-95 no-underline backdrop-blur-sm"
                        >
                           Ver Camisetas
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};