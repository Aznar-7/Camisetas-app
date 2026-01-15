import { motion, AnimatePresence } from "motion/react";
import { FaTimes, FaRulerCombined, FaArrowsAltH, FaArrowsAltV } from "react-icons/fa";

const SIZES = [
    { label: 'S', width: '50-51', length: '70-71' },
    { label: 'M', width: '52-53', length: '72-73' },
    { label: 'L', width: '54-55', length: '74-75' },
    { label: 'XL', width: '56-57', length: '76-77' },
    { label: 'XXL', width: '58-60', length: '78-79' },
];

export const ModalTalles = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
                    
                    {/* BACKDROP BLUR */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md cursor-pointer"
                    />

                    {/* MODAL CONTAINER - AUMENTADO a max-w-4xl */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
                        className="relative w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl z-10 font-sans"
                    >
                        {/* HEADER - TEXTOS MÁS GRANDES */}
                        <div className="bg-[#020617] p-8 md:p-10 flex justify-between items-center relative overflow-hidden">
                            {/* Decoración fondo */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            
                            <div>
                                <h3 className="text-white text-3xl md:text-4xl font-black uppercase tracking-tighter flex items-center gap-4">
                                    <FaRulerCombined className="text-accent" />
                                    Guía de Talles
                                </h3>
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-2 ml-10">Fit Regular / Oficial</p>
                            </div>
                            <button 
                                onClick={onClose}
                                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-10 text-xl"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* CONTENT GRID - MAYOR ESPACIADO */}
                        <div className="p-8 md:p-12 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                            
                            {/* COLUMNA IZQ: IMAGEN - AUMENTADA */}
                            <div className="flex flex-col items-center justify-center">
                                <div className="relative w-full aspect-square max-w-[350px] bg-slate-50 border border-slate-100 rounded-[2rem] p-8 flex items-center justify-center">
                                    {/* SVG CAMISETA */}
                                    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
                                        <motion.path 
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1.5, ease: "easeInOut" }}
                                            d="M60 20 L80 10 L120 10 L140 20 L180 50 L160 70 L140 55 L140 180 L60 180 L60 55 L40 70 L20 50 Z" 
                                            fill="none" 
                                            stroke="#CBD5E1" 
                                            strokeWidth="2"
                                            strokeLinecap="round" 
                                            strokeLinejoin="round"
                                        />
                                        {/* COTAS */}
                                        <line x1="65" y1="100" x2="135" y2="100" stroke="#FF7A1A" strokeWidth="2" strokeDasharray="4"/>
                                        <text x="100" y="95" textAnchor="middle" fill="#FF7A1A" fontSize="10" className="font-black">A - ANCHO</text>

                                        <line x1="150" y1="20" x2="150" y2="180" stroke="#0B274A" strokeWidth="2" strokeDasharray="4"/>
                                        <text x="160" y="100" textAnchor="middle" fill="#0B274A" fontSize="10" className="font-black" style={{writingMode: "vertical-rl"}}>B - LARGO</text>
                                    </svg>
                                </div>
                                <p className="text-xs font-medium text-center text-slate-400 mt-6 leading-relaxed px-4">
                                    * Te recomendamos comparar estas medidas con <br/> una prenda que te quede cómoda.
                                </p>
                            </div>

                            {/* COLUMNA DER: TABLA - MÁS GRANDE Y LEGIBLE */}
                            <div className="flex items-center w-full">
                                <div className="w-full">
                                    <div className="grid grid-cols-3 mb-6 text-[#020617] border-b border-slate-200 pb-4">
                                        <div className="text-sm font-black uppercase tracking-wider text-center">Talle</div>
                                        <div className="flex flex-col items-center gap-1">
                                            <FaArrowsAltH className="text-accent text-xl" />
                                            <span className="text-xs font-bold uppercase text-slate-500">Ancho (cm)</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1">
                                            <FaArrowsAltV className="text-[#0B274A] text-xl" />
                                            <span className="text-xs font-bold uppercase text-slate-500">Largo (cm)</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        {SIZES.map((size, i) => (
                                            <motion.div 
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                key={size.label} 
                                                className="grid grid-cols-3 py-4 px-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                                            >
                                                <div className="flex items-center justify-center">
                                                    {/* Badge más grande */}
                                                    <span className="w-12 h-12 rounded-xl bg-[#020617] text-white flex items-center justify-center text-sm font-bold shadow-lg shadow-slate-300">
                                                        {size.label}
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-center text-lg font-bold text-slate-700">
                                                    {size.width}
                                                </div>
                                                <div className="flex items-center justify-center text-lg font-bold text-slate-700">
                                                    {size.length}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};