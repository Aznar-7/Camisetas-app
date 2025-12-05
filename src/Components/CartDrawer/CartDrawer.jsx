import './CartDrawer.css'
import { useCart } from '../../Context/CartContext.jsx';
import { Link } from 'react-router-dom';


export const CartDrawer = () => {
    const { cart, isCartOpen, closeCart, getTotalPrice, removeFromCart } = useCart();


    return (
        <>
            {/* EL OVERLAY OSCURO (Fondo) */}
            <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={closeCart}></div>

            {/* EL DRAWER (Panel Lateral) */}
            <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>

                {/* HEADER */}
                <div className='drawer-header'>
                    <h3>Tu Carrito ({cart.length})</h3>
                    <button className='btn-close-drawer' onClick={closeCart}>&times;</button>
                </div>

                {/* BODY (Productos) */}
                <div className='drawer-body'>
                    {cart.length === 0 ? (
                        <div className='empty-msg'>
                            <p> <strong>Tu carrito está vacío</strong></p>
                            <button className='btn btn-outline-custom btn-ir-a-comprar' onClick={closeCart}>Ir a comprar</button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={`${item.id}-${item.selectedSize}`} className='drawer-item'>
                                <div className='cart-image-container'>
                                    <img className='cart-item-image' src={item.img} alt={item.team} />
                                </div>
                                <div className='item-details'>
                                    <h4>{item.team}</h4>
                                    <p className='item-meta'>{item.year} | Talle: {item.selectedSize}</p>
                                    <div className='price-row'>
                                        <span>{item.quantity} x <strong>{item.price}</strong></span>
                                        <button className='btn-remove' onClick={() => removeFromCart(item.id, item.selectedSize)}>
                                            <i className="bi bi-trash"></i> Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* FOOTER (Totales y Botones) */}
                {cart.length > 0 && (
                    
                    <div className='drawer-footer'>
                        <hr />
                        <div className='total-row'>
                            <span>Subtotal:</span>
                            <span className='total-amount'>${getTotalPrice()}</span>
                        </div>
                        <hr />
                        <p className='shipping-note'>Envío calculado en el checkout.</p>
                        <Link to="/checkout" className="btn btn-view-cart w-100 mb-2" onClick={closeCart}>
                            FINALIZAR COMPRA
                        </Link>
                    </div>

                )}

            </div>

        </>
    )
}
