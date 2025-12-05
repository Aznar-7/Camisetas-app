import { useState } from 'react';
import { useCart } from '../../Context/CartContext';
import { Link } from 'react-router-dom';
import './Checkout.css';

export const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'mp', 'transfer'
  
  // Estado para los datos del usuario
  const [formData, setFormData] = useState({
    email: '', name: '', surname: '', phone: '',
    address: '', city: '', province: 'Buenos Aires', zip: ''
  });

  const subtotal = getTotalPrice();
  const shippingCost = 1500; 
  const total = subtotal + shippingCost;

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleFinalizePurchase = (e) => {
    e.preventDefault();
    if (paymentMethod === 'mp') {
      // Aquí redirigirías a MercadoPago real
      alert("Redirigiendo a Mercado Pago para abonar $" + total);
    } else if (paymentMethod === 'transfer') {
      alert("¡Gracias! Te enviamos los datos por mail. Tu pedido se procesará al recibir el comprobante.");
      clearCart();
    } else {
      alert("¡Pago con Tarjeta procesado con éxito!");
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
      <div className="container-fluid p-0"> {/* Fluid para ocupar todo el ancho si se quiere, o container normal */}
        <div className="row g-0"> {/* g-0 quita espacios extraños entre columnas grandes */}
          
          {/* --- COLUMNA IZQUIERDA: DATOS Y PAGO --- */}
          <div className="col-lg-7 p-4 p-md-5 bg-white form-column">
            <h2 className="mb-4 checkout-title">Finalizar Compra</h2>
            
            <form onSubmit={handleFinalizePurchase}>
              
              {/* SECCIÓN 1: DATOS DE ENVÍO */}
              <section className="mb-5">
                <h5 className="section-header"><span className="step-number">1</span> Envío y Contacto</h5>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small text-muted">Email</label>
                    <input type="email" name="email" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small text-muted">Nombre</label>
                    <input type="text" name="name" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small text-muted">Apellido</label>
                    <input type="text" name="surname" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-8">
                     <label className="form-label small text-muted">Dirección</label>
                    <input type="text" name="address" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-4">
                     <label className="form-label small text-muted">Teléfono</label>
                    <input type="text" name="phone" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-5">
                    <label className="form-label small text-muted">Provincia</label>
                    <select name="province" className="form-select checkout-input" onChange={handleInputChange}>
                      <option>Buenos Aires</option>
                      <option>CABA</option>
                      <option>Córdoba</option>
                      <option>Santa Fe</option>
                      <option>Mendoza</option>
                      {/* ... más provincias */}
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small text-muted">Ciudad</label>
                    <input type="text" name="city" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small text-muted">CP</label>
                    <input type="text" name="zip" className="form-control checkout-input" required onChange={handleInputChange} />
                  </div>
                </div>
              </section>

              {/* SECCIÓN 2: MEDIO DE PAGO */}
              <section className="mb-4">
                <h5 className="section-header"><span className="step-number">2</span> Forma de Pago</h5>
                
                {/* Selector de opciones (Radio Cards) */}
                <div className="payment-options mb-4">
                  
                  {/* Opción Tarjeta */}
                  <div 
                    className={`payment-option-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="form-check">
                      <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'card'} readOnly />
                      <label className="form-check-label fw-bold">Tarjeta de Crédito/Débito</label>
                    </div>
                    <i className="bi bi-credit-card-2-front fs-4"></i>
                  </div>

                  {/* Opción Mercado Pago */}
                  <div 
                    className={`payment-option-card ${paymentMethod === 'mp' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('mp')}
                  >
                    <div className="form-check">
                      <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'mp'} readOnly />
                      <label className="form-check-label fw-bold">Mercado Pago</label>
                    </div>
                    <span className="badge bg-primary text-white">MP</span>
                  </div>

                  {/* Opción Transferencia */}
                  <div 
                    className={`payment-option-card ${paymentMethod === 'transfer' ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod('transfer')}
                  >
                    <div className="form-check">
                      <input className="form-check-input" type="radio" name="payment" checked={paymentMethod === 'transfer'} readOnly />
                      <label className="form-check-label fw-bold">Transferencia (10% OFF)</label>
                    </div>
                    <i className="bi bi-bank fs-4"></i>
                  </div>
                </div>

                {/* --- CONTENIDO DINÁMICO SEGÚN PAGO --- */}
                
                {/* A) Formulario Tarjeta */}
                {paymentMethod === 'card' && (
                  <div className="payment-details-box fade-in">
                    <div className="row g-3">
                      <div className="col-12">
                        <input type="text" className="form-control checkout-input" placeholder="Número de Tarjeta" maxLength={19} required />
                      </div>
                      <div className="col-6">
                        <input type="text" className="form-control checkout-input" placeholder="Nombre del Titular" required />
                      </div>
                      <div className="col-3">
                        <input type="text" className="form-control checkout-input" placeholder="MM/AA" maxLength={5} required />
                      </div>
                      <div className="col-3">
                         <input type="password" className="form-control checkout-input" placeholder="CVV" maxLength={4} required />
                      </div>
                    </div>
                  </div>
                )}

                {/* B) Mercado Pago */}
                {paymentMethod === 'mp' && (
                  <div className="payment-details-box text-center fade-in">
                    <p className="mb-3">Serás redirigido a Mercado Pago para completar la transacción de forma segura.</p>
                    <img src="https://logotipoz.com/wp-content/uploads/2021/10/versiones-logo-mercado-pago.jpg" alt="Mercado Pago" style={{height: '50px'}} />
                  </div>
                )}

                {/* C) Transferencia */}
                {paymentMethod === 'transfer' && (
                  <div className="payment-details-box fade-in bg-light">
                    <p className="fw-bold mb-2">Datos Bancarios:</p>
                    <ul className="list-unstyled small mb-3">
                      <li><strong>Banco:</strong> Santander Río</li>
                      <li><strong>Alias:</strong> CAMISETAS.AGV.FUTBOL</li>
                      <li><strong>CBU:</strong> 0000003100044888999</li>
                      <li><strong>Titular:</strong> AGV Store S.A.</li>
                    </ul>
                    <div className="alert alert-info py-2 small">
                      <i className="bi bi-info-circle"></i> Al finalizar, enviá el comprobante por WhatsApp o Mail.
                    </div>
                  </div>
                )}

              </section>

              {/* BOTÓN FINAL */}
              <button type="submit" className="btn btn-pay-now w-100 mt-3">
                {paymentMethod === 'mp' ? 'PAGAR CON MERCADO PAGO' : 
                 paymentMethod === 'transfer' ? 'FINALIZAR ORDEN' : 
                 `PAGAR $${total.toLocaleString()}`}
              </button>

            </form>
          </div>

          {/* --- COLUMNA DERECHA: RESUMEN (Sticky) --- */}
          <div className="col-lg-5 p-4 p-md-5 bg-light summary-column border-start">
            <div className="sticky-summary">
              <h4 className="mb-4">Tu Pedido</h4>
              
              <div className="checkout-items-scroll">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="d-flex align-items-center mb-3">
                    <div className="position-relative me-3">
                      <img src={item.img} alt={item.team} className="checkout-thumb rounded border" />
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-0">{item.team}</h6>
                      <small className="text-muted">{item.selectedSize}</small>
                    </div>
                    <div className="text-end fw-bold">
                      ${(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Envío</span>
                <span>${shippingCost.toLocaleString()}</span>
              </div>
              {paymentMethod === 'transfer' && (
                 <div className="d-flex justify-content-between mb-2 text-success">
                   <span>Descuento Transferencia (10%)</span>
                   <span>-${(total * 0.10).toLocaleString()}</span>
                 </div>
              )}

              <hr />
              
              <div className="d-flex justify-content-between fs-4 fw-bold text-primary-dark">
                <span>Total</span>
                <span>
                  {paymentMethod === 'transfer' 
                    ? `$${(total * 0.9).toLocaleString()}` 
                    : `$${total.toLocaleString()}`
                  }
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;