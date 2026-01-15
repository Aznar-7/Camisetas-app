import { useState, useMemo, useEffect, useRef } from 'react';
import { useCart } from '../../Context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { coupons } from '../../data/coupons';
import swal from 'sweetalert2';
import Confetti from 'react-confetti';

// Iconos Oficiales
import { SiMercadopago } from "react-icons/si";
import { FaCreditCard, FaUniversity, FaCheckCircle, FaLock, FaChevronLeft, FaCloudUploadAlt, FaRegImage } from "react-icons/fa";

export const Checkout = () => {
    const { cart, getTotalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    
    // --- ESTADOS ---
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [couponInput, setCouponInput] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponStatus, setCouponStatus] = useState({ type: 'neutral', message: '' });
    const [processingState, setProcessingState] = useState('idle'); // idle, processing, redirecting, success
    const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    // Estados de Datos
    const [formData, setFormData] = useState({
        email: '', name: '', surname: '', phone: '', address: '', city: '', zip: ''
    });
    
    // Estado Tarjeta
    const [cardData, setCardData] = useState({ number: '', holder: '', expiry: '', cvv: '' });
    
    // Estado Transferencia
    const [transferReceipt, setTransferReceipt] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // --- CÁLCULOS ---
    const subtotal = getTotalPrice();
    const baseShipping = 1500;
    const freeShippingThreshold = 150000;

    const { shippingCost, couponDiscount, transferDiscount, total } = useMemo(() => {
        const isShippingFree = subtotal >= freeShippingThreshold || appliedCoupon?.type === 'shipping';
        const resolvedShipping = isShippingFree ? 0 : baseShipping;

        let discount = 0;
        if (appliedCoupon) {
            discount = appliedCoupon.type === 'percent' 
                ? Math.round(subtotal * (appliedCoupon.value / 100))
                : appliedCoupon.type === 'fixed' ? Math.min(appliedCoupon.value, subtotal) : 0;
        }

        const preTransferTotal = Math.max(subtotal - discount, 0) + resolvedShipping;
        const transferSavings = paymentMethod === 'transfer' ? Math.round(preTransferTotal * 0.10) : 0;

        return {
            shippingCost: resolvedShipping,
            couponDiscount: discount,
            transferDiscount: transferSavings,
            total: Math.max(preTransferTotal - transferSavings, 0)
        };
    }, [appliedCoupon, baseShipping, paymentMethod, subtotal]);

    const formatCurrency = (val) => `$${val.toLocaleString('es-AR')}`;
    
    // Handlers
    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    
    const handleCardChange = (e) => {
        let val = e.target.value;
        if (e.target.name === 'number') val = val.replace(/\D/g, '').slice(0, 16);
        if (e.target.name === 'cvv') val = val.replace(/\D/g, '').slice(0, 4);
        if (e.target.name === 'expiry') val = val.replace(/\D/g, '').slice(0, 4);
        setCardData({ ...cardData, [e.target.name]: val });
    };

    const handleFileUpload = (e) => {
        if (e.target.files[0]) setTransferReceipt(e.target.files[0]);
    };

    // --- LÓGICA DE CUPONES ---
    const handleApplyCoupon = (event) => {
        if (event) event.preventDefault();
        const normalized = couponInput.trim().toUpperCase();
        if (!normalized) return;

        const coupon = coupons[normalized];
        if (!coupon) {
            setAppliedCoupon(null);
            setCouponStatus({ type: 'error', message: 'Cupón no encontrado.' });
            swal.fire({ toast: true, position: 'top-end', icon: 'error', title: 'Cupón inválido', showConfirmButton: false, timer: 2000 });
            return;
        }

        setAppliedCoupon(coupon);
        setCouponStatus({ type: 'success', message: '¡Descuento aplicado!' });
        setCouponInput('');
        swal.fire({ toast: true, position: 'top-end', icon: 'success', title: 'Cupón aplicado', showConfirmButton: false, timer: 2000 });
    };

    // --- PROCESAMIENTO ---
    const handleFinalizePurchase = () => {
        if (!formData.email || !formData.name || !formData.address) {
            swal.fire({ icon: 'warning', title: 'Datos incompletos', text: 'Completa la información de envío.', confirmButtonColor: '#020617' });
            return;
        }

        if (paymentMethod === 'card') {
            if (cardData.number.length < 16 || !cardData.cvv || !cardData.holder) {
                swal.fire({ icon: 'error', title: 'Tarjeta inválida', text: 'Revisa los datos de tu tarjeta.', confirmButtonColor: '#020617' });
                return;
            }
        }

        if (paymentMethod === 'transfer' && !transferReceipt) {
            swal.fire({ icon: 'warning', title: 'Falta comprobante', text: 'Sube la foto de la transferencia.', confirmButtonColor: '#020617' });
            return;
        }

        const delay = paymentMethod === 'mp' ? 3000 : 2500;
        setProcessingState(paymentMethod === 'mp' ? 'redirecting' : 'processing');
        setTimeout(() => { setProcessingState('success'); clearCart(); }, delay);
    };

    // --- VISTAS FULL SCREEN ---
    if (processingState === 'success') {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4 overflow-hidden">
                <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={500} />
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-200">
                    <FaCheckCircle className="text-white text-5xl" />
                </motion.div>
                <h1 className="text-4xl font-black text-[#020617] uppercase mb-4 tracking-tighter">¡Pedido Confirmado!</h1>
                <p className="text-slate-500 max-w-sm mb-8 font-medium text-lg">
                    Enviamos el detalle a <b>{formData.email}</b>.
                    <br/>¡Gracias por confiar en AGV!
                </p>
                <Link to="/" className="bg-[#020617] text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-accent transition-all duration-300 no-underline shadow-xl">
                    Volver a la Tienda
                </Link>
            </div>
        );
    }

    if (processingState === 'redirecting') {
        return (
            <div className="min-h-screen bg-[#009EE3] flex flex-col items-center justify-center text-white">
                <SiMercadopago className="text-9xl mb-8 animate-bounce filter drop-shadow-lg" />
                <h2 className="text-2xl font-black uppercase tracking-widest">Conectando con MP...</h2>
            </div>
        );
    }

    if (cart.length === 0) return <EmptyCartView />;

    return (
        <div className="bg-[#F8F9FA] min-h-screen py-24 lg:py-32 relative font-sans">
            
            {/* Loading Overlay */}
            {processingState === 'processing' && (
                <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-slate-100 border-t-[#020617] rounded-full animate-spin mb-6"/>
                    <p className="font-bold text-[#020617] tracking-[0.2em] uppercase text-sm">Procesando Pago...</p>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center gap-6 mb-12">
                    <Link to="/" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 text-slate-400 hover:text-primary hover:border-primary transition-all no-underline">
                        <FaChevronLeft />
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-black text-[#020617] uppercase tracking-tighter">Checkout</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    
                    {/* COLUMNA IZQUIERDA: DATOS Y PAGO */}
                    <div className="lg:col-span-7 space-y-8">
                        
                        {/* 1. Envío */}
                        <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
                            <h3 className="text-sm font-black text-[#020617] uppercase tracking-[0.2em] mb-8 border-b border-slate-50 pb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px]">1</span> 
                                Información de Envío
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Email" name="email" type="email" placeholder="ejemplo@email.com" onChange={handleInputChange} full />
                                <Input label="Nombre" name="name" placeholder="Tu nombre" onChange={handleInputChange} />
                                <Input label="Apellido" name="surname" placeholder="Tu apellido" onChange={handleInputChange} />
                                <Input label="Dirección" name="address" placeholder="Calle y Altura" onChange={handleInputChange} full />
                                <Input label="Ciudad" name="city" placeholder="Ciudad" onChange={handleInputChange} />
                                <Input label="Código Postal" name="zip" placeholder="CP" onChange={handleInputChange} />
                            </div>
                        </section>

                        {/* 2. Pago */}
                        <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
                            <h3 className="text-sm font-black text-[#020617] uppercase tracking-[0.2em] mb-8 border-b border-slate-50 pb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px]">2</span> 
                                Método de Pago
                            </h3>
                            
                            <div className="space-y-4">
                                <PaymentCard 
                                    id="card" 
                                    selected={paymentMethod} 
                                    onSelect={setPaymentMethod}
                                    icon={<FaCreditCard />}
                                    title="Tarjeta de Crédito / Débito"
                                    subtitle="3 cuotas sin interés"
                                />

                                {/* Formulario Tarjeta Desplegable */}
                                <AnimatePresence>
                                    {paymentMethod === 'card' && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }} 
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 mt-2 space-y-4">
                                                <Input name="number" placeholder="0000 0000 0000 0000" onChange={handleCardChange} maxLength={16} value={cardData.number} />
                                                <Input name="holder" placeholder="NOMBRE DEL TITULAR" onChange={handleCardChange} value={cardData.holder} />
                                                <div className="grid grid-cols-2 gap-4">
                                                    <Input name="expiry" placeholder="MM/AA" onChange={handleCardChange} maxLength={4} value={cardData.expiry} />
                                                    <Input name="cvv" placeholder="123" type="password" onChange={handleCardChange} maxLength={4} value={cardData.cvv} />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <PaymentCard 
                                    id="mp" 
                                    selected={paymentMethod} 
                                    onSelect={setPaymentMethod}
                                    icon={<SiMercadopago />}
                                    title="Mercado Pago"
                                    subtitle="Dinero en cuenta o Rapipago"
                                    isMp
                                />

                                <PaymentCard 
                                    id="transfer" 
                                    selected={paymentMethod} 
                                    onSelect={setPaymentMethod}
                                    icon={<FaUniversity />}
                                    title="Transferencia Bancaria"
                                    subtitle="10% DE DESCUENTO ADICIONAL"
                                    isPromo
                                />

                                {/* Formulario Transferencia Desplegable */}
                                <AnimatePresence>
                                    {paymentMethod === 'transfer' && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }} 
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="bg-[#EEF2FF] p-6 rounded-3xl border border-indigo-100 mt-2">
                                                <div className="text-center font-mono text-xs text-indigo-800 space-y-2 mb-6 bg-white/50 p-4 rounded-xl border border-indigo-50">
                                                    <p>CBU: <span className="font-bold text-lg select-all">0000003100044888</span></p>
                                                    <p>Alias: <span className="font-bold text-lg select-all">AGV.STORE.OK</span></p>
                                                </div>
                                                
                                                <label className="block text-[10px] font-black uppercase text-indigo-900 mb-2 ml-2">Subir Comprobante</label>
                                                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                                                <div 
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className={`border-2 border-dashed ${transferReceipt ? 'border-green-400 bg-green-50' : 'border-indigo-300 hover:bg-white'} rounded-2xl p-8 text-center cursor-pointer transition-all`}
                                                >
                                                    {transferReceipt ? (
                                                        <div className="flex flex-col items-center text-green-700">
                                                            <FaCheckCircle className="text-2xl mb-2" />
                                                            <span className="font-bold text-sm">Comprobante Cargado</span>
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-center text-indigo-400">
                                                            <FaCloudUploadAlt className="text-3xl mb-2" />
                                                            <span className="font-bold text-xs uppercase">Toca para subir foto</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </section>
                    </div>

                    {/* COLUMNA DERECHA: RESUMEN (Sticky) */}
                    <aside className="lg:col-span-5 relative">
                        <div className="lg:sticky lg:top-32 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                            <div className="bg-[#020617] p-8 text-white text-center">
                                <h4 className="font-black uppercase tracking-[0.2em] text-sm">Resumen de Compra</h4>
                            </div>
                            
                            {/* LISTA DE PRODUCTOS - AHORA MÁS GRANDES */}
                            <div className="p-8 max-h-[400px] overflow-y-auto bg-slate-50/50 custom-scrollbar">
                                {cart.map(item => (
                                    <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 mb-6 items-center group">
                                        
                                        {/* Imagen Grande */}
                                        <div className="w-24 h-28 shrink-0 bg-white rounded-2xl border border-slate-200 p-2 shadow-sm group-hover:scale-105 transition-transform duration-300">
                                            <img src={item.img} className="w-full h-full object-contain mix-blend-multiply" alt={item.team} />
                                        </div>
                                        
                                        {/* Detalles */}
                                        <div className="flex-grow min-w-0">
                                            <h5 className="text-sm font-black text-[#020617] uppercase leading-tight line-clamp-2 mb-1">{item.team}</h5>
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{item.selectedSize}</span>
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">x{item.quantity}</span>
                                            </div>
                                            <span className="text-lg font-black text-[#FF7A1A] block">{formatCurrency(item.price * item.quantity)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* CUPONES Y TOTALES */}
                            <div className="p-8 border-t border-slate-100 bg-white">
                                <form onSubmit={handleApplyCoupon} className="flex gap-3 mb-6">
                                    <input 
                                        className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold uppercase outline-none focus:border-[#020617] focus:ring-1 focus:ring-[#020617] transition-all"
                                        placeholder="CÓDIGO DE CUPÓN"
                                        value={couponInput}
                                        onChange={(e) => setCouponInput(e.target.value)}
                                    />
                                    <button type="submit" className="bg-[#020617] text-white text-[10px] font-black px-5 rounded-xl hover:bg-slate-800 transition-colors tracking-wider">APLICAR</button>
                                </form>
                                {couponStatus.message && (
                                    <div className={`text-center text-[10px] font-bold mb-4 p-2 rounded-lg ${couponStatus.type === 'error' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
                                        {couponStatus.message}
                                    </div>
                                )}

                                <div className="space-y-3 pt-2">
                                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                                        <span>Subtotal</span>
                                        <span className="text-[#020617]">{formatCurrency(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                                        <span>Envío</span>
                                        <span className={shippingCost === 0 ? 'text-green-600' : 'text-[#020617]'}>{shippingCost === 0 ? 'GRATIS' : formatCurrency(shippingCost)}</span>
                                    </div>
                                    {paymentMethod === 'transfer' && (
                                        <div className="flex justify-between text-xs font-black text-indigo-600 uppercase bg-indigo-50 p-2 rounded-lg">
                                            <span>Desc. Transferencia</span>
                                            <span>-{formatCurrency(transferDiscount)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between items-end pt-6 mt-6 border-t-2 border-slate-100">
                                    <span className="font-black text-[#020617] uppercase text-sm tracking-widest mb-1">Total Final</span>
                                    <span className="font-black text-[#020617] text-3xl tracking-tighter leading-none">{formatCurrency(total)}</span>
                                </div>

                                <button 
                                    onClick={handleFinalizePurchase}
                                    className="w-full bg-[#FF7A1A] text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-orange-200 mt-8 hover:bg-[#ff6600] active:scale-[0.98] transition-all"
                                >
                                    Confirmar Compra
                                </button>
                                
                                <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-2 pt-4 opacity-70">
                                    <FaLock className="text-[#020617]" /> 
                                    Pago 100% Protegido por SSL
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

// --- COMPONENTES UI REUTILIZABLES ---
const Input = ({ label, name, type = "text", placeholder, onChange, full, maxLength, value }) => (
    <div className={full ? 'md:col-span-2' : ''}>
        {label && <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">{label}</label>}
        <input 
            type={type} name={name} placeholder={placeholder} onChange={onChange} maxLength={maxLength} value={value}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-bold text-[#020617] outline-none focus:border-[#020617] focus:ring-1 focus:ring-[#020617] placeholder:text-slate-300 transition-all shadow-sm"
        />
    </div>
);

const PaymentCard = ({ id, selected, onSelect, icon, title, subtitle, isMp, isPromo }) => (
    <div 
        onClick={() => onSelect(id)}
        className={`flex items-center gap-5 p-6 rounded-2xl border-2 cursor-pointer transition-all group ${
            selected === id 
            ? isMp ? 'border-[#009EE3] bg-[#009EE3]/5' : (isPromo ? 'border-indigo-600 bg-indigo-50' : 'border-[#020617] bg-[#020617]/5')
            : 'border-slate-100 bg-white hover:border-slate-300 shadow-sm hover:shadow-md'
        }`}
    >
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-colors shrink-0 ${
            selected === id 
            ? isMp ? 'bg-[#009EE3] text-white' : (isPromo ? 'bg-indigo-600 text-white' : 'bg-[#020617] text-white')
            : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'
        }`}>
            {icon}
        </div>
        <div className="flex-grow min-w-0">
            <h4 className="text-sm font-black text-[#020617] uppercase leading-none mb-1.5">{title}</h4>
            <p className={`text-[10px] font-bold uppercase tracking-wide truncate ${isPromo ? 'text-indigo-600' : 'text-slate-400'}`}>{subtitle}</p>
        </div>
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
            selected === id 
            ? isMp ? 'border-[#009EE3]' : (isPromo ? 'border-indigo-600' : 'border-[#020617]')
            : 'border-slate-200'
        }`}>
            {selected === id && <div className={`w-2.5 h-2.5 rounded-full ${isMp ? 'bg-[#009EE3]' : (isPromo ? 'bg-indigo-600' : 'bg-[#020617]')}`} />}
        </div>
    </div>
);

const EmptyCartView = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F9FA]">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-4xl">🛍️</div>
        <h2 className="text-3xl font-black text-[#020617] uppercase mb-8 tracking-tighter">Tu carrito está vacío</h2>
        <Link to="/" className="bg-[#020617] text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-accent transition-all no-underline shadow-xl">
            Ir al catálogo
        </Link>
    </div>
);

export default Checkout;