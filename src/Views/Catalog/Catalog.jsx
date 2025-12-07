import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { products } from "../../data/products"; // corregido: carpeta 'data' en minúsculas
import Card from "../../Components/Card/Card.jsx";
import "./Catalog.css";

export const Catalog = () => {
    const { categoryId } = useParams();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q');

    const [filteredProducts, setFilteredProducts] = useState([]);
    const [title, setTitle] = useState("");

    useEffect(() => {
        let result = [];
        let pageTitle = '';

        // Caso 1: Búsqueda
        if (searchQuery) {
            pageTitle = `Resultados para "${searchQuery}"`;
            const query = searchQuery.toLowerCase();
            result = products.filter(p =>
                (p.team || '').toLowerCase().includes(query) ||
                (p.league || '').toLowerCase().includes(query) ||
                (p.tag || '').toLowerCase().includes(query) ||
                (p.type || '').toLowerCase().includes(query) // corrección typo: type
            );
        }

        // Caso 2: Retro
        else if (categoryId === 'retro') {
            pageTitle = 'Camisetas Retro';
            result = products.filter(p => p.isRetro === true); // finder -> filter
        }

        // Caso 3: Categoria especifica
        else if (categoryId) {
            pageTitle = categoryId.replace(/-/g, ' ').toUpperCase();

            if (categoryId === 'selecciones') {
                result = products.filter(p => (p.league || '') === 'Selección');
            } else if (categoryId === 'ligas-europeas') {
                result = products.filter(p => (p.league || '') !== 'Selección');
            } else {
                result = products.filter(p =>
                    (p.league || '').toLowerCase().replace(/ /g, '-') === categoryId.toLowerCase()
                );
            }
        }
        // Caso 4: Todos los productos
        else {
            pageTitle = 'Catálogo Completo';
            result = products;
        }

        setFilteredProducts(result);
        setTitle(pageTitle);
        window.scrollTo(0, 0);

    }, [categoryId, searchQuery]);

    return (
        <div className="catalog-container container py-5">
            <div className="catalog-header mb-4">
                <h1 className="catalog-title">{title}</h1>
                <p className="text-muted">{filteredProducts.length} productos encontrados</p>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="no-results text-center py-5">
                    <h3>🤷‍♂️ No encontramos nada por aquí.</h3>
                    <p>Probá buscando otro equipo o revisá nuestras categorías.</p>
                </div>
            ) : (
                <div className="grid-products">
                    {filteredProducts.map((product) => (
                        <Card key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Catalog;
