import { useCart } from '../../Context/CartContext.jsx';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from "motion/react";

export const CartDrawer = () => {
    const { cart, isCartOpen, closeCart, getTotalPrice, removeFromCart } = useCart();
    const total = getTotalPrice();
    const freeShippingThreshold = 150000; // Ejemplo: Envío gratis a los $150k
    const progress = Math.min((total / freeShippingThreshold) * 100, 100);

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* 1. OVERLAY (Glassmorphism Oscuro) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-[#020617]/60 backdrop-blur-md z-[110]"
                    />

                    {/* 2. DRAWER (Panel Lateral) */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-[450px] bg-white z-[120] shadow-2xl flex flex-col border-l border-white/10"
                    >
                        {/* --- HEADER --- */}
                        <div className="bg-[#020617] text-white p-6 relative overflow-hidden">
                            {/* Decoración de fondo */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            
                            <div className="flex justify-between items-center mb-4 relative z-10">
                                <h3 className="text-lg font-black uppercase tracking-widest flex items-center gap-2">
                                    Tu Vestuario <span className="bg-white/10 text-xs px-2 py-0.5 rounded-full text-slate-300 font-medium">{cart.length}</span>
                                </h3>
                                <button 
                                    onClick={closeCart}
                                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 hover:rotate-90 transition-all duration-300"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Barra de Envío Gratis */}
                            <div className="relative z-10">
                                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2 text-slate-400">
                                    <span>{progress < 100 ? `Faltan $${freeShippingThreshold - total} para envío gratis` : "¡Tienes envío gratis! 🚚"}</span>
                                    <span>{Math.round(progress)}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className={`h-full rounded-full ${progress >= 100 ? 'bg-green-400' : 'bg-accent'}`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* --- BODY: LISTA DE PRODUCTOS --- */}
                        <div className="flex-grow overflow-y-auto p-6 bg-slate-50">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-0 animate-fadeIn" style={{ animationFillMode: 'forwards' }}>
                                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                                        <span className="text-4xl">⚽</span>
                                    </div>
                                    <div>
                                        <h4 className="text-primary font-black text-xl mb-2">Tu carrito está vacío</h4>
                                        <p className="text-slate-400 text-sm max-w-[200px] mx-auto">
                                            ¿No sabes por dónde empezar? Revisa nuestra colección retro.
                                        </p>
                                    </div>
                                    <button 
                                        onClick={closeCart}
                                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm tracking-widest hover:bg-primary/90 transition-all shadow-lg"
                                    >
                                        VER CATÁLOGO
                                    </button>
                                </div>
                            ) : (
                                <ul className="space-y-4">
                                    <AnimatePresence>
                                        {cart.map((item) => (
                                            <motion.li 
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -50 }}
                                                key={`${item.id}-${item.selectedSize}-${item.customName}`} 
                                                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group relative overflow-hidden"
                                            >
                                                <div className="flex gap-4">
                                                    {/* Imagen con fondo gris (Consistencia) */}
                                                    <div className="w-20 h-24 bg-[#F8F9FA] rounded-xl flex items-center justify-center p-2 shrink-0 border border-slate-100">
                                                        <img src={item.img} alt={item.team} className="w-full h-full object-contain mix-blend-multiply" />
                                                    </div>
                                                    
                                                    <div className="flex-grow min-w-0 flex flex-col justify-between py-1">
                                                        <div>
                                                            <div className="flex justify-between items-start">
                                                                <h4 className="font-black text-primary text-sm uppercase leading-tight truncate pr-4">
                                                                    {item.team}
                                                                </h4>
                                                                <span className="text-xs font-bold text-primary">${item.price * item.quantity}</span>
                                                            </div>
                                                            <div className="flex flex-wrap gap-2 mt-2">
                                                                <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                                                                    Talle: {item.selectedSize}
                                                                </span>
                                                                {(item.customName || item.customNumber) && (
                                                                    <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded border border-amber-100 flex items-center gap-1">
                                                                        <span>✏️</span> {item.customNumber} {item.customName}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Acciones */}
                                                        <div className="flex justify-between items-end mt-2">
                                                            <span className="text-xs text-slate-400 font-medium">Cant: {item.quantity}</span>
                                                            
                                                            <button 
                                                                onClick={() => removeFromCart(item.id, item.selectedSize)}
                                                                className="text-slate-400 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg group/trash"
                                                                title="Eliminar"
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                                                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                                                                    <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.li>
                                        ))}
                                    </AnimatePresence>
                                </ul>
                            )}
                        </div>

                        {/* --- FOOTER: TOTALES --- */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-white border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-20">
                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-slate-500 text-xs font-medium">
                                        <span>Subtotal</span>
                                        <span>${total}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500 text-xs font-medium">
                                        <span>Envío</span>
                                        <span className="text-green-600 font-bold">{total >= freeShippingThreshold ? 'GRATIS' : 'Calculado luego'}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                        <span className="font-black text-primary text-lg">TOTAL</span>
                                        <span className="font-black text-primary text-2xl">${total}</span>
                                    </div>
                                </div>
                                
                                <Link 
                                    to="/checkout" 
                                    onClick={closeCart}
                                    className="relative overflow-hidden w-full bg-[#020617] text-white text-center py-4 rounded-xl font-black uppercase tracking-[0.2em] text-sm hover:bg-accent transition-all duration-300 shadow-xl group block no-underline"
                                >
                                    <span className="relative z-10 group-hover:tracking-[0.3em] transition-all duration-300">Iniciar Compra</span>
                                </Link>
                                
                                <div className="mt-4 flex justify-center gap-2 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                    {['visa', 'mastercard', 'amex'].map(card => (
                                        <div key={card} className="h-6 w-10 bg-slate-100 rounded border border-slate-200" />
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};