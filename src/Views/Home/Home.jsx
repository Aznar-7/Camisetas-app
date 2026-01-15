import React from 'react'
import { motion } from "motion/react"
import { Hero } from '../../Components/Hero/Hero.jsx'
import Card from '../../Components/Card/Card.jsx'
import { products } from '../../data/products.js'
import { Link } from 'react-router-dom'

export const Home = () => {
    // Configuración de animación "Snappy" (Rápida y fluida)
    const transitionSpec = { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { y: 30, opacity: 0, scale: 0.98 },
        visible: { 
            y: 0, 
            opacity: 1, 
            scale: 1,
            transition: transitionSpec 
        }
    };

    return (
        <div className="bg-secondary min-h-screen overflow-x-hidden">
            
            {/* 1. HERO SECTION (Pantalla Completa) */}
            <Hero />

            {/* 2. BARRA DE BENEFICIOS (Sin overlap buggy) 
               - Usamos un fondo blanco limpio que separa el Hero oscuro del catálogo.
               - shadow-xl para que "flote" sobre el fondo gris de la web.
            */}
            <div className="bg-white border-b border-slate-100 relative z-20 shadow-xl">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100"
                    >
                        {[
                            { icon: "🚚", title: "Envíos Flash", desc: "Despachamos en 24hs a todo el país." },
                            { icon: "🛡️", title: "Compra Protegida", desc: "Tus datos blindados con seguridad SSL." },
                            { icon: "💎", title: "Calidad Oficial", desc: "Garantía total de tela y estampados." }
                        ].map((benefit, index) => (
                            <motion.div 
                                key={index} 
                                variants={cardVariants}
                                className="py-10 px-4 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors duration-300 cursor-default"
                            >
                                <div className="mb-4 relative">
                                    {/* Círculo decorativo detrás del icono */}
                                    <div className="absolute inset-0 bg-accent/10 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300" />
                                    <span className="text-4xl relative z-10 grayscale group-hover:grayscale-0 transition-all duration-300 block transform group-hover:-translate-y-1">
                                        {benefit.icon}
                                    </span>
                                </div>
                                <h5 className="text-primary font-black uppercase text-sm tracking-widest mb-2">
                                    {benefit.title}
                                </h5>
                                <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-[220px]">
                                    {benefit.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* 3. SECCIÓN DE PRODUCTOS */}
            <section className="py-24 max-w-7xl mx-auto px-6 relative" id="catalogo">
                
                {/* TÍTULO CON DETALLE VISUAL */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={transitionSpec}
                    className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6 border-b border-slate-200 pb-8"
                >
                    <div className="relative">
                        <span className="text-accent font-bold text-xs tracking-[0.2em] uppercase mb-2 block">
                            Colección 2026
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-primary uppercase leading-none">
                            Últimos <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-500">
                                Lanzamientos
                            </span>
                        </h2>
                    </div>
                    
                    {/* Botón "Ver Todo" alineado al título */}
                    <Link 
                        to="/category/ligas-europeas" 
                        className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-accent transition-colors uppercase tracking-widest group no-underline"
                    >
                        Ver colección completa
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </motion.div>

                {/* GRILLA DE PRODUCTOS */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "0px 0px -100px 0px" }} // Carga justo a tiempo
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
                >
                    {products.slice(0, 8).map(product => (
                        <motion.div key={product.id} variants={cardVariants}>
                            <Card product={product} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* BOTÓN MÓVIL (Solo aparece en celular si no hay espacio arriba) */}
                <div className="md:hidden mt-12 text-center">
                    <Link 
                        to="/category/ligas-europeas" 
                        className="inline-block bg-white text-primary border border-slate-200 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-sm hover:border-primary transition-all no-underline"
                    >
                        Ver todo el catálogo
                    </Link>
                </div>

            </section>
        </div>
    )
}

export default Home