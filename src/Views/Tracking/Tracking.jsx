import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { FaSearch, FaBox, FaTruck, FaMapMarkerAlt, FaCheckCircle, FaClipboardCheck, FaChevronLeft } from "react-icons/fa";
import swal from 'sweetalert2';

// --- MOCK DATA PARA SIMULAR RESPUESTA API ---
const MOCK_TRACKING = {
    id: "AGV-8842-DK",
    status: "in_transit", // prepared, shipped, in_transit, delivered
    estimatedDate: "Mañana, 14:00 - 18:00hs",
    origin: "Buenos Aires, CABA",
    destination: "Córdoba Capital",
    carrier: "Andreani",
    progress: 75,
    history: [
        { icon: FaClipboardCheck, label: "Orden Recibida", date: "12 Ene, 10:30hs", completed: true, location: "Tienda AGV" },
        { icon: FaBox, label: "Empaquetado", date: "12 Ene, 15:45hs", completed: true, location: "Depósito Central" },
        { icon: FaTruck, label: "En Camino", date: "13 Ene, 08:20hs", completed: true, location: "Centro Distribución BsAs" },
        { icon: FaMapMarkerAlt, label: "Llegando a destino", date: "Actualidad", completed: false, location: "En tránsito a Córdoba", active: true },
        { icon: FaCheckCircle, label: "Entregado", date: "--", completed: false, location: "Domicilio del cliente" },
    ]
};

export const Tracking = () => {
    const [inputCode, setInputCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [trackingData, setTrackingData] = useState(null);

    // Efecto de montaje (animación de entrada)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!inputCode.trim()) return;

        setLoading(true);
        setTrackingData(null);

        // Simulación de API call
        setTimeout(() => {
            setLoading(false);
            if (inputCode.toUpperCase() === 'ERROR') {
                swal.fire({
                    icon: 'error',
                    title: 'Envío no encontrado',
                    text: 'El código ingresado no existe. Prueba con "AGV-TEST".',
                    confirmButtonColor: '#0B274A'
                });
            } else {
                setTrackingData(MOCK_TRACKING);
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] pb-20 pt-24 lg:pt-32 relative overflow-hidden">
            
            {/* Background Decorativo */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1EAE98]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute top-40 left-0 w-64 h-64 bg-[#FF7A1A]/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                
                {/* HEADLINE */}
                <div className="text-center mb-12">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4 border border-slate-100"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Sistema de Seguimiento AGV</span>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-[#0B274A] mb-4 tracking-tight"
                    >
                        ¿Dónde está mi <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A1A] to-[#ff9a4d]">Camiseta?</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 font-medium max-w-md mx-auto"
                    >
                        Ingresa el código de seguimiento que te enviamos por mail para ver el estado en tiempo real.
                    </motion.p>
                </div>

                {/* SEARCH BOX */}
                <motion.form 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    onSubmit={handleSearch}
                    className="bg-white p-2 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center max-w-xl mx-auto mb-16 relative overflow-hidden group"
                >
                    <div className="pl-6 text-slate-400">
                        <FaSearch />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Ej: AGV-8842-DK" 
                        className="w-full px-4 py-4 outline-none text-[#0B274A] font-bold tracking-widest uppercase placeholder:normal-case placeholder:tracking-normal placeholder:font-medium placeholder:text-slate-300"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                    />
                    <button 
                        disabled={loading}
                        className="bg-[#0B274A] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-[#153a69] transition-all disabled:opacity-80 disabled:cursor-not-allowed shrink-0 relative overflow-hidden"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                        ) : (
                            "Buscar"
                        )}
                    </button>
                    {/* Borde animado al focus (opcional) */}
                    <div className="absolute inset-0 border-2 border-[#FF7A1A] rounded-2xl opacity-0 pointer-events-none group-focus-within:opacity-100 transition-opacity duration-300" />
                </motion.form>

                {/* RESULTADOS */}
                <AnimatePresence mode='wait'>
                    {trackingData && !loading && (
                        <motion.div 
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden"
                        >
                            {/* HEADER RESULTADO */}
                            <div className="bg-[#0B274A] text-white p-8 md:p-10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1EAE98] rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                
                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div>
                                        <div className="inline-block bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold tracking-[0.2em] mb-3 border border-white/10">
                                            {trackingData.carrier} LOGISTICS
                                        </div>
                                        <h2 className="text-3xl font-black tracking-wider uppercase mb-1">{trackingData.id}</h2>
                                        <p className="text-slate-300 text-sm font-medium">Llega: <span className="text-[#1EAE98] font-bold">{trackingData.estimatedDate}</span></p>
                                    </div>
                                    <div className="text-right hidden md:block">
                                        <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Destino</div>
                                        <div className="text-xl font-bold">{trackingData.destination}</div>
                                    </div>
                                </div>

                                {/* Barra de Progreso General */}
                                <div className="mt-10 relative h-2 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${trackingData.progress}%` }}
                                        transition={{ duration: 1.5, ease: "circOut" }}
                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF7A1A] to-[#ff9a4d]"
                                    />
                                </div>
                            </div>

                            {/* CONTENIDO PRINCIPAL (MAPA + TIMELINE) */}
                            <div className="grid md:grid-cols-2">
                                
                                {/* TIMELINE */}
                                <div className="p-8 md:p-10 bg-white">
                                    <h3 className="text-sm font-black text-[#0B274A] uppercase tracking-[0.2em] mb-8 border-b border-slate-100 pb-4">
                                        Historial de Eventos
                                    </h3>
                                    
                                    <div className="relative pl-4 border-l-2 border-slate-100 space-y-10">
                                        {trackingData.history.map((step, index) => (
                                            <TimelineItem 
                                                key={index} 
                                                step={step} 
                                                isLast={index === trackingData.history.length - 1} 
                                                index={index}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* MAPA DECORATIVO */}
                                <div className="bg-slate-50 border-t md:border-t-0 md:border-l border-slate-100 relative h-64 md:h-auto min-h-[300px]">
                                    {/* Imagen de mapa estática (simulación) */}
                                    <img 
                                        src="https://docs.mapbox.com/mapbox-gl-js/assets/radar.gif" 
                                        alt="Map View" 
                                        className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700 mix-blend-multiply"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />
                                    
                                    <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/50">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#FF7A1A] rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                                                <FaTruck />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado Actual</div>
                                                <div className="font-bold text-[#0B274A] text-sm">En tránsito hacia planta</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// --- COMPONENTE SUB-ITEM TIMELINE ---
const TimelineItem = ({ step, isLast, index }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className={`relative pl-8 ${isLast ? '' : ''}`}
        >
            {/* Punto / Icono en la línea */}
            <div 
                className={`absolute -left-[21px] top-0 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10 transition-colors duration-500 ${
                    step.completed ? 'bg-[#1EAE98] text-white' : 
                    step.active ? 'bg-[#FF7A1A] text-white scale-110 shadow-lg shadow-orange-200' : 'bg-slate-200 text-slate-400'
                }`}
            >
                <step.icon className="text-sm" />
            </div>

            <div className={`transition-opacity duration-500 ${step.completed || step.active ? 'opacity-100' : 'opacity-40'}`}>
                <h4 className="font-bold text-[#0B274A] text-base mb-1">{step.label}</h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs md:text-sm text-slate-500 font-medium">
                    <span>{step.date}</span>
                    {step.location && (
                        <>
                            <span className="hidden sm:inline w-1 h-1 bg-slate-300 rounded-full" />
                            <span>{step.location}</span>
                        </>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Tracking;