import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from "motion/react"
import { useCart } from '../../Context/CartContext'
import swal from 'sweetalert2'

export const Card = ({ product }) => {
    const { addToCart } = useCart();

    const handleQuickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart({ ...product, selectedSize: 'L', quantity: 1 });
        swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: `<span class="font-bold text-primary">${product.team}</span>`,
            text: 'Agregado al carrito',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            background: '#fff',
            iconColor: '#1EAE98'
        });
    };

    // Física rápida y "snappy"
    const springConfig = { type: "spring", stiffness: 400, damping: 25 };

    return (
        <motion.div 
            whileHover={{ y: -6 }}
            transition={springConfig}
            className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 flex flex-col h-full transform-gpu"
        >
            {/* 1. SECTOR IMAGEN (Maximizada) */}
            {/* p-3: Padding reducido para que la imagen ocupe casi todo el espacio */}
            <div className="relative aspect-[4/5] w-full bg-[#F8F9FA] p-3 overflow-hidden flex items-center justify-center border-b border-slate-100">
                
                {/* BADGES SÓLIDOS (Alto Contraste) */}
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
                    {product.isRetro ? (
                        <span className="bg-[#020617] text-white text-[9px] font-black px-3 py-1.5 rounded-md uppercase tracking-widest shadow-md border border-white/20">
                            Retro
                        </span>
                    ) : product.tag ? (
                        // Usamos bg-accent (Naranja) para que destaque sí o sí sobre el fondo claro
                        <span className="bg-accent text-white text-[9px] font-black px-3 py-1.5 rounded-md uppercase tracking-widest shadow-md">
                            {product.tag}
                        </span>
                    ) : null}
                </div>

                <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center relative z-10">
                    <motion.img 
                        whileHover={{ scale: 1.15 }} // Zoom un poco más agresivo ya que la imagen es grande
                        transition={springConfig}
                        src={product.img} 
                        alt={product.team} 
                        className="w-full h-full object-contain drop-shadow-md group-hover:drop-shadow-2xl will-change-transform"
                        loading="lazy"
                    />
                </Link>

                {/* Botón Flotante (Pop Effect) */}
                <button 
                    onClick={handleQuickAdd}
                    className="absolute bottom-3 right-3 w-10 h-10 bg-white text-primary rounded-full flex items-center justify-center shadow-lg border border-slate-100 z-20 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-accent hover:text-white hover:border-accent"
                    title="Agregar rápido"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M11.354 6.354a.5.5 0 0 0-.708-.708L8 8.293 6.854 7.146a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0l3-3z"/>
                        <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1H.5zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                    </svg>
                </button>
            </div>

            {/* 2. SECTOR INFO */}
            <div className="p-4 flex flex-col flex-grow bg-white">
                {/* Meta Info */}
                <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                        {product.league}
                    </span>
                    <span className="text-[9px] font-bold text-slate-500 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                        {product.year}
                    </span>
                </div>

                {/* Título */}
                <Link to={`/product/${product.id}`} className="no-underline group/link mb-2 block">
                    <h3 className="text-sm font-black text-[#020617] leading-tight group-hover/link:text-accent transition-colors line-clamp-2 uppercase">
                        {product.team}
                    </h3>
                </Link>

                {/* Footer Precio (Alineado abajo) */}
                <div className="mt-auto flex justify-between items-end pt-3 border-t border-slate-50">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                        {product.type}
                    </span>
                    <span className="text-lg font-black text-[#020617] leading-none">
                        ${product.price}
                    </span>
                </div>
            </div>
        </motion.div>
    )
}

export default Card;