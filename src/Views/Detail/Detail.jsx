import './Detail.css';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // Para capturar el ID de la URL
import { products } from '../../data/products'; // Tu base de datos
import swal from 'sweetalert2';
import { useCart } from '../../Context/CartContext.jsx';

export const Detail = () => {
    // Contexto del carrito
    const { addToCart } = useCart();

    const { id } = useParams(); // Captura el ID de la URL
    const [product, setProduct] = useState(null);
    const [customNumber, setCustomNumber] = useState('');
    const [customName, setCustomName] = useState('');
    const [size, setSize] = useState(null);



    // Efecto para buscar el producto y hacer scroll arriba al entrar
    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        setProduct(foundProduct);
        window.scrollTo(0, 0); // Scroll al tope de la página
    }, [id]);

    const handleAddToCart = () => {
        if (!size) return; // No agregar si no hay talle seleccionado

        const itemToAdd = {
            id: product.id,
            team: product.team,
            price: product.price,
            img: product.img,
            selectedSize: size,
            customName: customName || null,
            customNumber: customNumber || null
        };
        addToCart(itemToAdd);

        //alerta visual con swal
        swal.fire({
            title: '¡Agregado al carrito!',
            text: `${product.team} - Talle ${size} ha sido agregado a tu carrito.`,
            icon: 'success',
            confirmButtonText: 'Continuar comprando'
        });

    };

    if (!product) return <div className='container py-5'>Cargando producto...</div>;

    return (
        <div className="container py-5 detail-container">
            <div className='row'>
                {/* COLUMNA IZQUIERDA: IMAGEN */}
                <div className="col-md-6 mb-4">
                    <div className='detail-image-container'>
                        {product.isRetro && <span className="badge-retro-detail">RETRO COLLECTION</span>}
                        <img src={product.img} alt={product.team} className="img-fluid detail-img" />
                    </div>
                </div>

                {/* COLUMNA DERECHA: INFO Y COMPRA */}
                <div className="col-md-6">
                    <div className="detail-info">
                        <h5 className="text-muted">{product.league} - {product.year}</h5>
                        <h1 className='detail-title'>{product.team} <span className="detail-type">({product.type})</span></h1>
                    </div>

                    <div className='price-container'>
                        <span className='detail-price'>${product.price}</span>
                        <span className="detail-shipping">Envío Gratis 🚚</span>
                    </div>

                    <hr />

                    {/* SELECCIÓN DE TALLE */}
                    <div className='mb-4'>
                        <label className="fw-bold mb-2">Seleccionar Talle:</label>
                        <div className='sizes-grid'>
                            {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                <button key={s}
                                    className={`size-btn ${size === s ? 'active' : ''}`}
                                    onClick={() => setSize(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                        {size && <p className="text-success small mt-1">Has seleccionado: Talle {size}</p>}
                    </div>

                    {/* PERSONALIZACIÓN (Dorsal) */}
                    <div className="customization-box mb-4">
                        <label className="fw-bold mb-2 d-flex align-items-center gap-2">
                            <i className="bi bi-pencil-square"></i> Personalizar Dorsal (+$10)
                        </label>

                        <div className="row g-2">
                            <div className='col-8'>
                                <input
                                    type="text"
                                    className="form-control custom-input"
                                    placeholder="Nombre (Ej: MESSI)"
                                    value={customName}
                                    onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                                    maxLength={12}
                                />
                            </div>
                            <div className='col-4'>
                                <input
                                    type='text'
                                    className='form-control custom-input'
                                    placeholder='N°'
                                    value={customNumber}
                                    onChange={(e) => setCustomNumber(e.target.value)}
                                    max={99}
                                />
                            </div>
                        </div>

                        <p className="small text-muted mt-1">*Tipografía oficial de la época</p>
                    </div>

                    {/* BOTÓN DE COMPRA */}
                    <button
                        className='btn btn-add-to-cart w-100'
                        disabled={!size}
                        onClick={handleAddToCart}
                    >
                        {size ? 'AGREGAR AL CARRITO' : 'SELECCIONA UN TALLE'}
                    </button>

                    <div className="secure-payment mt-3 text-center">
                        <small>🔒 Transacción segura garantizada por MercadoPago</small>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Detail;
