import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "motion/react"

// Imágenes de alta calidad para el slider
const heroImages = [
    "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?q=80&w=2223&auto=format&fit=crop", 
    "https://eldiario.com/wp-content/uploads/2024/06/6e57a505d142f2a1e50283e3c40e479264621a60.jpg",
    "https://img.planetafobal.com/2023/03/talleres-camiseta-titular-givova-2023-za.jpg",
    "https://i0.wp.com/www.argensend.com/wp-content/uploads/2022/07/JAOBNYKKM5FHVNNSLKJ2ENHVWI.webp?fit=1440%2C810&ssl=1",
    "https://media.tycsports.com/files/2024/11/15/787218/nueva-camiseta-seleccion-argentina_862x485.webp",
];

export const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    // Lógica del Slider Automático
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // Configuración de animación "Snappy"
    const transitionSpec = { 
        duration: 0.5, 
        ease: [0.16, 1, 0.3, 1] 
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.2 }
        }
    };

    const textVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: transitionSpec }
    };

    const buttonVariants = {
        hidden: { scale: 0.9, opacity: 0 },
        visible: { scale: 1, opacity: 1, transition: transitionSpec }
    };

    return (
        <section className="relative h-screen w-full flex items-center bg-[#020617] overflow-hidden">
            
            {/* --- FONDO: SLIDER ANIMADO --- */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentImage}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${heroImages[currentImage]}')` }}
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
            </div>

            {/* --- CONTENIDO --- */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full pt-16">
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl"
                >
                    <motion.div variants={textVariants} className="flex items-center gap-3 mb-6">
                        <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                        <span className="text-accent font-mono text-xs font-bold tracking-[0.2em] uppercase">
                            Official Gear / Season 2026
                        </span>
                    </motion.div>

                    <motion.h1 
                        variants={textVariants}
                        className="text-6xl md:text-8xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-xl"
                    >
                        Viste la <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                            Gloria.
                        </span>
                    </motion.h1>

                    <motion.p 
                        variants={textVariants}
                        className="text-lg text-slate-300 max-w-lg leading-relaxed mb-10 border-l-2 border-accent/50 pl-6 font-medium"
                    >
                        Ingeniería textil aplicada al deporte. Camisetas oficiales con tecnología de alto rendimiento y ediciones retro de colección.
                    </motion.p>

                    <motion.div variants={containerVariants} className="flex flex-col sm:flex-row gap-4 items-start">
                        <motion.a 
                            href="#catalogo"
                            variants={buttonVariants}
                            whileHover={{ y: -2, backgroundColor: "#FF8C33" }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative bg-accent text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest text-sm overflow-hidden no-underline shadow-lg shadow-accent/20"
                        >
                            <span className="relative z-10">Ver Catálogo</span>
                            <div className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                        </motion.a>

                        <motion.a 
                            href="/category/retro"
                            variants={buttonVariants}
                            whileHover={{ y: -2, borderColor: "#ffffff", color: "#ffffff" }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-4 rounded-lg font-bold uppercase tracking-widest text-sm border border-white/30 text-slate-200 hover:bg-white/5 transition-colors no-underline backdrop-blur-sm"
                        >
                            Retro Edition
                        </motion.a>
                    </motion.div>
                </motion.div>
            </div>
            
            {/* --- INDICADOR DE SCROLL ANIMADO (NUEVO) --- */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">Scroll</span>
                
                {/* La "pista" o track del scroll */}
                <div className="w-[2px] h-16 bg-white/10 rounded-full overflow-hidden relative">
                    {/* La "gota" animada */}
                    <motion.div 
                        animate={{ y: [-64, 64] }} // Se mueve desde arriba hasta salir por abajo
                        transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            ease: "easeInOut",
                            repeatDelay: 0.5 
                        }}
                        className="w-full h-1/2 bg-gradient-to-b from-transparent via-accent to-transparent"
                    />
                </div>
            </motion.div>

            {/* --- PUNTOS DEL SLIDER --- */}
            <div className="absolute bottom-10 right-10 flex gap-2 z-20 hidden sm:flex">
                {heroImages.map((_, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        className={`h-1 rounded-full transition-all duration-300 ${currentImage === idx ? 'w-8 bg-accent' : 'w-4 bg-white/30'}`}
                    />
                ))}
            </div>

        </section>
    )
}

export default Hero