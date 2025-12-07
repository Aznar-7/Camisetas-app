import { useState, useMemo } from 'react';
import { useCart } from '../../Context/CartContext';
import { Link } from 'react-router-dom';
import { coupons } from '../../data/coupons';
import './Checkout.css';

export const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponStatus, setCouponStatus] = useState({ type: 'neutral', message: '' });

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    surname: '',
    phone: '',
    address: '',
    city: '',
    province: 'Buenos Aires',
    zip: ''
  });

  const subtotal = getTotalPrice();
  const baseShipping = 1500;

  const { shippingCost, couponDiscount, transferDiscount, total } = useMemo(() => {
    const isShippingFree = appliedCoupon?.type === 'shipping';
    const resolvedShipping = isShippingFree ? 0 : baseShipping;

    const discount = appliedCoupon
      ? appliedCoupon.type === 'percent'
        ? Math.round(subtotal * (appliedCoupon.value / 100))
        : appliedCoupon.type === 'fixed'
          ? Math.min(appliedCoupon.value, subtotal)
          : 0
      : 0;

    const preTransferTotal = Math.max(subtotal - discount, 0) + resolvedShipping;
    const transferSavings = paymentMethod === 'transfer' ? Math.round(preTransferTotal * 0.1) : 0;

    return {
      shippingCost: resolvedShipping,
      couponDiscount: discount,
      transferDiscount: transferSavings,
      total: Math.max(preTransferTotal - transferSavings, 0)
    };
  }, [appliedCoupon, baseShipping, paymentMethod, subtotal]);

  const formatCurrency = (value) => `$${value.toLocaleString('es-AR')}`;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApplyCoupon = (event) => {
    event.preventDefault();
    const normalized = couponInput.trim().toUpperCase();

    if (!normalized) {
      setAppliedCoupon(null);
      setCouponStatus({ type: 'error', message: 'Ingresá un código válido para aplicar un beneficio.' });
      return;
    }

    const coupon = coupons[normalized];

    if (!coupon) {
      setAppliedCoupon(null);
      setCouponStatus({ type: 'error', message: 'Cupón no encontrado o vencido. Probá con otro.' });
      return;
    }

    setAppliedCoupon(coupon);
    setCouponStatus({
      type: 'success',
      message:
        coupon.type === 'percent'
          ? `Aplicamos ${coupon.value}% de descuento sobre tus productos.`
          : coupon.type === 'fixed'
            ? `Aplicamos $${coupon.value.toLocaleString('es-AR')} de descuento.`
            : '¡Envío bonificado en este pedido!'
    });
  };

  const handleFinalizePurchase = (e) => {
    e.preventDefault();
    if (paymentMethod === 'mp') {
      alert('Redirigiendo a Mercado Pago para abonar ' + formatCurrency(total));
    } else if (paymentMethod === 'transfer') {
      alert('¡Gracias! Te enviamos los datos por mail. Tu pedido se procesará al recibir el comprobante.');
      clearCart();
    } else {
      alert('¡Pago con Tarjeta procesado con éxito!');
      clearCart();
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center empty-checkout">
        <h2>No hay nada que pagar 🤷‍♂️</h2>
        <Link to="/" className="btn btn-primary-action mt-3">Volver al Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="checkout-wrapper">
      <div className="container-xl">
        <div className="row g-lg-4 g-3">

          {/* --- COLUMNA IZQUIERDA: DATOS Y PAGO --- */}
          <div className="col-lg-7">
            <div className="p-4 p-md-5 bg-white form-column">
              <div className="d-flex align-items-start justify-content-between flex-wrap gap-3 mb-4">
                <div>
                  <p className="text-muted mb-1 fw-semibold text-uppercase tracking-1">Checkout seguro</p>
                  <h2 className="checkout-title">Finalizar compra</h2>
                </div>
                <div className="security-badges">
                  <span className="badge rounded-pill bg-soft datos-badge">Datos encriptados</span>
                  <span className="badge rounded-pill bg-soft datos-badge">Compra protegida</span>
                </div>
              </div>

              <form onSubmit={handleFinalizePurchase}>

                {/* SECCIÓN 1: DATOS DE ENVÍO */}
                <section className="mb-5">
                  <div className="section-header d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <h5 className="mb-0"><span className="step-number">1</span>Datos de envío</h5>
                    <span className="text-muted small">Recibirás tu factura y tracking en tu email</span>
                  </div>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label small text-muted">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control checkout-input"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Nombre</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control checkout-input"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Apellido</label>
                      <input
                        type="text"
                        name="surname"
                        className="form-control checkout-input"
                        required
                        value={formData.surname}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-8">
                      <label className="form-label small text-muted">Dirección</label>
                      <input
                        type="text"
                        name="address"
                        className="form-control checkout-input"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small text-muted">Teléfono</label>
                      <input
                        type="text"
                        name="phone"
                        className="form-control checkout-input"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-5">
                      <label className="form-label small text-muted">Provincia</label>
                      <select
                        name="province"
                        className="form-select checkout-input"
                        value={formData.province}
                        onChange={handleInputChange}
                      >
                        <option>Buenos Aires</option>
                        <option>CABA</option>
                        <option>Córdoba</option>
                        <option>Santa Fe</option>
                        <option>Mendoza</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small text-muted">Ciudad</label>
                      <input
                        type="text"
                        name="city"
                        className="form-control checkout-input"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small text-muted">CP</label>
                      <input
                        type="text"
                        name="zip"
                        className="form-control checkout-input"
                        required
                        value={formData.zip}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </section>

                {/* SECCIÓN 2: MEDIO DE PAGO */}
                <section className="mb-4">
                  <div className="section-header d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <h5 className="mb-0"><span className="step-number">2</span>Pago</h5>
                    <span className="text-muted small">Elegí tu forma preferida</span>
                  </div>

                  <div className="payment-options mb-4">

                    <div
                      className={`payment-option-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'card'} readOnly />
                        <label className="form-check-label fw-bold">Tarjeta de Crédito/Débito</label>
                        <p className="text-muted small mb-0">Pagá hasta en 3 cuotas</p>
                      </div>
                      <div className="payment-icon-circle">💳</div>
                    </div>

                    <div
                      className={`payment-option-card ${paymentMethod === 'mp' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('mp')}
                    >
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'mp'} readOnly />
                        <label className="form-check-label fw-bold">Mercado Pago</label>
                        <p className="text-muted small mb-0">Usá tu saldo o tarjetas guardadas</p>
                      </div>
                      <span className="badge mp-badge">MP</span>
                    </div>

                    <div
                      className={`payment-option-card ${paymentMethod === 'transfer' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('transfer')}
                    >
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'transfer'} readOnly />
                        <label className="form-check-label fw-bold">Transferencia bancaria</label>
                        <p className="text-success small mb-0">10% off pagando contado</p>
                      </div>
                      <div className="payment-icon-circle">🏦</div>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="payment-details-box fade-in">
                      <div className="row g-3">
                        <div className="col-12">
                          <input type="text" className="form-control checkout-input" placeholder="Número de tarjeta" maxLength={19} required />
                        </div>
                        <div className="col-6">
                          <input type="text" className="form-control checkout-input" placeholder="Nombre del titular" required />
                        </div>
                        <div className="col-3">
                          <input type="text" className="form-control checkout-input" placeholder="MM/AA" maxLength={5} required />
                        </div>
                        <div className="col-3">
                          <input type="password" className="form-control checkout-input" placeholder="CVV" maxLength={4} required />
                        </div>
                      </div>
                      <p className="text-muted small mt-3 mb-0">Validamos tus datos con tecnologías similares a las usadas en Mercado Pago.</p>
                    </div>
                  )}

                  {paymentMethod === 'mp' && (
                    <div className="payment-details-box text-center fade-in">
                      <p className="mb-3">Te llevamos a Mercado Pago para que completes la transacción de forma segura.</p>
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Mercado_Pago.svg/2560px-Mercado_Pago.svg.png" alt="Mercado Pago" className="mp-logo" />
                      <p className="text-muted small mt-2 mb-0">Aceptamos tarjetas, saldo en cuenta y efectivo en puntos de pago.</p>
                    </div>
                  )}

                  {paymentMethod === 'transfer' && (
                    <div className="payment-details-box fade-in bg-light">
                      <p className="fw-bold mb-2">Datos bancarios</p>
                      <ul className="list-unstyled small mb-3">
                        <li><strong>Banco:</strong> Santander Río</li>
                        <li><strong>Alias:</strong> CAMISETAS.AGV.FUTBOL</li>
                        <li><strong>CBU:</strong> 0000003100044888999</li>
                        <li><strong>Titular:</strong> AGV Store S.A.</li>
                      </ul>
                      <div className="alert alert-info py-2 small mb-0">
                        <i className="bi bi-info-circle"></i> Envíanos el comprobante para acelerar el despacho.
                      </div>
                    </div>
                  )}

                </section>

                <button type="submit" className="btn btn-pay-now w-100 mt-3">
                  {paymentMethod === 'mp' ? 'Pagar con Mercado Pago'
                    : paymentMethod === 'transfer' ? 'Finalizar orden'
                      : `Pagar ${formatCurrency(total)}`}
                </button>
                <p className="text-center small text-muted mt-2 mb-0">Tus datos están protegidos. Solo los usaremos para este envío.</p>

              </form>
            </div>
          </div>

          {/* --- COLUMNA DERECHA: RESUMEN (Sticky) --- */}
          <div className="col-lg-5">
            <div className="p-4 p-md-5 bg-light summary-column border-start">
              <div className="sticky-summary">
                <h4 className="mb-4">Tu pedido</h4>

                <div className="checkout-items-scroll">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}`} className="d-flex align-items-center mb-3">
                      <div className="position-relative me-3">
                        <img src={item.img} alt={item.team} className="checkout-thumb rounded border" />
                        <span className="badge rounded-pill checkout-qty-badge">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="mb-0">{item.team}</h6>
                        <small className="text-muted">Talle {item.selectedSize}</small>
                      </div>
                      <div className="text-end fw-bold">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="coupon-box">
                  <form className="d-flex gap-2" onSubmit={handleApplyCoupon}>
                    <input
                      type="text"
                      className="form-control checkout-input"
                      placeholder="¿Tenés un cupón?"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                    />
                    <button type="submit" className="btn btn-outline-primary btn-sm px-3">Aplicar</button>
                  </form>
                  {couponStatus.message && (
                    <p className={`small mt-2 mb-0 ${couponStatus.type === 'error' ? 'text-danger' : 'text-success'}`}>
                      {couponStatus.message}
                    </p>
                  )}
                  {appliedCoupon && (
                    <button
                      type="button"
                      className="btn btn-link text-decoration-none small px-0 mt-1"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponStatus({ type: 'neutral', message: 'Cupón removido.' });
                      }}
                    >
                      Quitar cupón {appliedCoupon.code}
                    </button>
                  )}
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 align-items-center">
                  <span className="text-muted">Envío</span>
                  <div className="d-flex flex-column text-end">
                    <span className={shippingCost === 0 ? 'text-success fw-semibold' : ''}>
                      {shippingCost === 0 ? 'Bonificado' : formatCurrency(shippingCost)}
                    </span>
                    {appliedCoupon?.type === 'shipping' && <small className="text-success">Cupón aplicado</small>}
                  </div>
                </div>
                {couponDiscount > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-success">
                    <span>Descuento cupón ({appliedCoupon.code})</span>
                    <span>-{formatCurrency(couponDiscount)}</span>
                  </div>
                )}
                {paymentMethod === 'transfer' && (
                  <div className="d-flex justify-content-between mb-2 text-success">
                    <span>Descuento transferencia (10%)</span>
                    <span>-{formatCurrency(transferDiscount)}</span>
                  </div>
                )}

                <hr />

                <div className="d-flex justify-content-between fs-4 fw-bold text-primary-dark align-items-center">
                  <div>
                    <span>Total</span>
                    <p className="mb-0 small text-muted">Impuestos incluidos</p>
                  </div>
                  <span>{formatCurrency(total)}</span>
                </div>

                <div className="trust-hints">
                  <span>🚚 Llega entre 48 y 72 hs</span>
                  <span>↺ Cambios sin costo 30 días</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
