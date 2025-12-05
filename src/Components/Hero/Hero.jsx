import React from 'react'
import './Hero.css'

export const Hero = () => {
    return (
        <div className='hero-container'>
            <div className='hero-overlay'>
                <div className='hero-content text-center'>
                    <h1 className='hero-title'>VISTE LA <span className='highlight'>PASIÓN</span></h1>
                    <p className="hero-subtitle">
                        Las mejores camisetas actuales y retro de calidad de tus equipos favoritos.
                        Personalización oficial y envíos a todo el país.
                    </p>
                    <div className="hero-buttons">
                        <a href="#catalogo" className="btn-primary-custom">Ver Colección</a>
                        <a href="#retro" className="btn-outline-custom">Ir a Retro</a>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Hero