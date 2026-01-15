import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from "motion/react";
import { products } from '../../data/products';
import swal from 'sweetalert2';
import { useCart } from '../../Context/CartContext.jsx';
import { ModalTalles } from '../../Components/TallesGuideModal/ModalTalles'; // IMPORTAR MODAL

export const Detail = () => {
    const { addToCart } = useCart();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [customNumber, setCustomNumber] = useState('');
    const [customName, setCustomName] = useState('');
    const [size, setSize] = useState(null);
    const [isSizeModalOpen, setIsSizeModalOpen] = useState(false); // ESTADO DEL MODAL

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        setProduct(foundProduct);
        window.scrollTo(0, 0);
    }, [id]);

    const handleAddToCart = () => {
        if (!size) {
            swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'error',
                title: 'Selecciona un talle',
                showConfirmButton: false,
                timer: 1500
            });
            return;
        }

        const itemToAdd = {
            id: product.id,
            team: product.team,
            price: product.price,
            img: product.img,
            selectedSize: size,
            customName: customName || null,
            customNumber: customNumber || null,
            quantity: 1
        };
        addToCart(itemToAdd);

        swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: `<span class="font-bold text-primary">${product.team}</span>`,
            text: `Talle ${size} agregado`,
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            iconColor: '#1EAE98'
        });
    };

    if (!product) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }} 
                    className="w-12 h-12 border-4 border-slate-200 border-t-primary rounded-full"
                />
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-white pb-20 pt-24 lg:pt-32">
            
            {/* COMPONENTE MODAL */}
            <ModalTalles isOpen={isSizeModalOpen} onClose={() => setIsSizeModalOpen(false)} />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                
                {/* Breadcrumbs (Navegación) */}
                <nav className="text-xs font-bold text-slate-400 mb-8 uppercase tracking-widest">
                    <Link to="/" className="hover:text-primary transition-colors no-underline">Inicio</Link> 
                    <span className="mx-2">/</span> 
                    <Link to={`/category/${product.league.toLowerCase().replace(' ', '-')}`} className="hover:text-primary transition-colors no-underline">{product.league}</Link> 
                    <span className="mx-2">/</span> 
                    <span className="text-primary">{product.team}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                    
                    {/* --- COLUMNA IZQUIERDA: IMAGEN (Sticky) --- */}
                    <div className="lg:col-span-7">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="lg:sticky lg:top-32"
                        >
                            {/* Contenedor de Imagen Premium */}
                            <div className="relative aspect-[4/3] lg:aspect-square bg-[#F0F2F5] rounded-[2.5rem] flex items-center justify-center p-8 lg:p-16 overflow-hidden border border-slate-100 shadow-sm group">
                                
                                {/* Badge Flotante */}
                                {product.isRetro && (
                                    <div className="absolute top-6 left-6 z-20">
                                        <span className="bg-[#0B274A] text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl border border-white/10">
                                            Retro Collection
                                        </span>
                                    </div>
                                )}

                                <motion.img 
                                    src={product.img} 
                                    alt={product.team} 
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full h-full object-contain drop-shadow-2xl z-10 will-change-transform group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Fondo decorativo sutil detrás de la camiseta */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            
                            {/* Galería de miniaturas (Simulada para estética) */}
                            <div className="flex gap-4 mt-6 justify-center lg:justify-start opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                {[product.img, product.img].map((img, i) => (
                                    <div key={i} className="w-20 h-20 bg-[#F0F2F5] rounded-2xl p-2 border border-slate-200 cursor-pointer hover:border-primary transition-colors">
                                        <img src={img} className="w-full h-full object-contain" alt="" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* --- COLUMNA DERECHA: INFO Y COMPRA --- */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-5 flex flex-col h-full"
                    >
                        {/* Header del Producto */}
                        <div className="mb-8 border-b border-slate-100 pb-8">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase border border-accent/20 px-2 py-1 rounded">
                                    {product.year} Season
                                </span>
                                <div className="flex text-amber-400 text-xs gap-0.5">
                                    {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                                    <span className="text-slate-400 text-xs ml-2 font-medium">(24 reviews)</span>
                                </div>
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#020617] uppercase leading-[0.9] tracking-tight mb-6">
                                {product.team}
                            </h1>
                            
                            <div className="flex items-baseline gap-4">
                                <span className="text-4xl font-black text-primary">${product.price}</span>
                                <span className="text-lg text-slate-400 line-through font-medium Decoration-slate-300">
                                    ${(product.price * 1.2).toFixed(0)}
                                </span>
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded ml-auto">
                                    Stock Disponible
                                </span>
                            </div>
                        </div>

                        {/* Selector de Talle */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-sm font-black text-[#020617] uppercase tracking-wide">Talle</label>
                                {/* BOTÓN QUE ABRE EL MODAL */}
                                <button 
                                    onClick={() => setIsSizeModalOpen(true)}
                                    className="text-xs text-slate-500 underline decoration-slate-300 hover:text-primary transition-colors font-bold uppercase"
                                >
                                    Ver Guía de talles
                                </button>
                            </div>
                            <div className="grid grid-cols-5 gap-3">
                                {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                    <button 
                                        key={s}
                                        onClick={() => setSize(s)}
                                        className={`h-12 rounded-lg font-bold text-sm transition-all duration-200 border-2 ${
                                            size === s 
                                            ? 'bg-[#020617] border-[#020617] text-white shadow-lg transform -translate-y-1' 
                                            : 'bg-white border-slate-200 text-slate-500 hover:border-[#020617] hover:text-[#020617]'
                                        }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Personalización (Estilo Blueprint) */}
                        <div className="mb-8 bg-slate-50 rounded-2xl p-6 border border-dashed border-slate-300 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 bg-slate-200 text-slate-500 text-[9px] font-bold px-2 py-1 rounded-bl-lg">
                                OPCIONAL +$10.00
                            </div>
                            
                            <label className="flex items-center gap-2 text-sm font-black text-[#020617] uppercase tracking-wide mb-4">
                                <span className="text-lg">✨</span> Estampado Oficial
                            </label>
                            
                            <div className="space-y-3">
                                <input
                                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm font-bold outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-slate-300 uppercase tracking-widest"
                                    placeholder="NOMBRE (EJ: MESSI)"
                                    value={customName}
                                    onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                                    maxLength={12}
                                />
                                <div className="flex items-center gap-3">
                                    <input
                                        className="w-24 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm font-bold outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-center placeholder:text-slate-300"
                                        placeholder="N°"
                                        value={customNumber}
                                        onChange={(e) => setCustomNumber(e.target.value)}
                                        maxLength={2}
                                    />
                                    <p className="text-[10px] text-slate-400 leading-tight">
                                        Tipografía oficial {product.year}. <br/>No se aceptan cambios en productos personalizados.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Botones de Acción */}
                        <div className="mt-auto space-y-4">
                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleAddToCart}
                                className={`w-full py-5 rounded-xl font-black text-sm tracking-[0.2em] uppercase shadow-xl transition-all flex items-center justify-center gap-3 ${
                                    size 
                                    ? 'bg-accent text-white shadow-accent/30 hover:shadow-accent/50 hover:bg-[#ff852e]' 
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                                }`}
                            >
                                {size ? (
                                    <>
                                        <span>Agregar al Carrito</span>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                                    </>
                                ) : 'Selecciona un talle primero'}
                            </motion.button>
                            
                            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Envío inmediato a todo el país
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Detail;