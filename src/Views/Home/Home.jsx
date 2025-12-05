import React from 'react'
import './Home.css'
import { Hero } from '../../Components/Hero/Hero.jsx'
import Card from '../../Components/Card/Card.jsx'
import { products } from '../../data/products.js'

export const Home = () => {
    return (
        <div className='home-page'>
            {/*Hero*/}
            <Hero />

            {/*Seccion informativa*/}
            <div className='benefits-section py-5'>
                <div className='container'>
                    <div className='row text-center'>
                        <div className='col-md-4 mb-3 benefit-area'>
                            <div className='benefit-icon'>
                                🚚
                            </div>
                            <h5>Envios a todo el país</h5>
                            <p className="text-muted small">Seguro y rápido a tu puerta</p>
                        </div>

                        <div className='col-md-4 mb-3 benefit-area'>
                            <div className='benefit-icon'>
                                🛡️
                            </div>
                            <h5>Pago Protegido</h5>
                            <p className="text-muted small">Tarjetas, Transferencia y Billeteras</p>
                        </div>

                        <div className='col-md-4 mb-3 benefit-area'>
                            <div className='benefit-icon'>
                                ✨
                            </div>
                            <h5>Calidad Premiun</h5>
                            <p className="text-muted small">Telas oficiales y estampados HD</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sección de productos */}
            <div className="container my-5 cards-container" id='catalogo'>
                <h2 className="section-title text-center mb-5">
                    Catálogo <span className="text-accent">Oficial</span>
                </h2>
                <div className="grid-products">
                    {products.slice(0, 8).map(product => (
                        <Card key={product.id} product={product} />
                    ))}
                </div>
            </div>

        </div>
    )
}
