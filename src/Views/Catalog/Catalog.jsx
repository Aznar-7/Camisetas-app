import { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react'; // Mantenemos AnimatePresence solo para el mobile drawer
import { products } from '../../data/products';
import Card from '../../Components/Card/Card';
import FilterSidebar from './FilterSidebar';

export const Catalog = () => {
    const { categoryId } = useParams();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q');
    const [baseProducts, setBaseProducts] = useState([]);
    const [pageTitle, setPageTitle] = useState('');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    const [filters, setFilters] = useState({
        leagues: [],
        minPrice: 0,
        maxPrice: 999999
    });

    const [sortOrder, setSortOrder] = useState('featured');

    // Lógica de carga (Igual)
    useEffect(() => {
        let result = [];
        let title = '';

        if (searchQuery) {
            title = `Resultados: "${searchQuery}"`;
            const query = (searchQuery || '').toLowerCase();
            result = products.filter(p =>
                (p.team || '').toString().toLowerCase().includes(query) ||
                (p.league || '').toString().toLowerCase().includes(query)
            );
        } else if (categoryId === 'retro') {
            title = 'Colección Retro';
            result = products.filter(p => p.isRetro === true);
        } else if (categoryId === 'ligas-europeas') {
            title = 'Ligas Europeas';
            result = products.filter(p => {
                const league = (p.league || '').toString().trim().toLowerCase();
                // CORRECCIÓN: Excluir explícitamente ligas que no son europeas
                const blackList = ['selección', 'liga argentina', 'argentina', 'brasil', 'mls'];
                return league && !blackList.includes(league);
            });
        } else if (categoryId) {
            title = categoryId.replace(/-/g, ' ').toUpperCase();
            if (categoryId === 'selecciones') {
                result = products.filter(p => (p.league || '').toString() === 'Selección');
            } else {
                result = products.filter(p =>
                    (p.league || '').toString().toLowerCase().replace(/ /g, '-') === categoryId.toLowerCase()
                );
            }
        } else {
            title = 'Catálogo Completo';
            result = products;
        }

        setBaseProducts(result);
        setPageTitle(title);
        setFilters({ leagues: [], minPrice: 0, maxPrice: 999999 });
        window.scrollTo(0, 0);
    }, [categoryId, searchQuery]);

    // Lógica de filtrado (Igual)
    const finalProducts = useMemo(() => {
        let result = [...baseProducts];
        if (filters.leagues.length > 0) {
            result = result.filter(p => filters.leagues.includes(p.league));
        }
        result = result.filter(p => {
            const price = Number(p.price) || 0;
            const min = filters.minPrice === '' ? 0 : Number(filters.minPrice);
            const max = filters.maxPrice === '' ? 999999 : Number(filters.maxPrice);
            return price >= min && price <= max;
        });

        if (sortOrder === 'low-high') result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        if (sortOrder === 'high-low') result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        
        return result;
    }, [baseProducts, filters, sortOrder]);

    return (
        // CAMBIO: Fondo #F0F2F5 (Gris azulado) para mejor contraste con las cards blancas
        <div className="bg-[#F0F2F5] min-h-screen pt-28 pb-20">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                
                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-slate-300 gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="w-8 h-[3px] bg-accent inline-block"></span>
                            <span className="text-xs font-bold text-accent uppercase tracking-widest">Catálogo Oficial</span>
                        </div>
                        
                        <h1 className="text-4xl lg:text-5xl font-black text-[#020617] uppercase tracking-tighter">
                            {pageTitle}
                        </h1>
                    </div>

                    <div className="flex items-center gap-4 mt-6 md:mt-0">
                        <button 
                            onClick={() => setIsMobileFiltersOpen(true)}
                            className="lg:hidden flex items-center gap-2 bg-[#020617] text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest"
                        >
                            Filtros
                        </button>

                        <div className="flex items-center gap-3 bg-white border border-slate-300 rounded-lg px-4 py-3 shadow-sm">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest hidden sm:block">Ordenar:</span>
                            <select
                                className="bg-transparent text-[#020617] text-xs font-bold uppercase tracking-wide outline-none cursor-pointer"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                            >
                                <option value="featured">Relevancia</option>
                                <option value="low-high">Precio: Menor a Mayor</option>
                                <option value="high-low">Precio: Mayor a Menor</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="flex items-start gap-12 relative">
                    
                    {/* --- SIDEBAR --- */}
                    <aside className="hidden lg:block w-72 shrink-0 sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto pr-8 border-r border-slate-300">
                        <FilterSidebar 
                            allProducts={baseProducts} 
                            activeFilters={filters} 
                            onFilterChange={setFilters} 
                        />
                    </aside>

                    {/* --- GRILLA DE PRODUCTOS (SIN ANIMATEPRESENCE COMPLEX) --- */}
                    <main className="flex-grow min-h-[500px]">
                        
                        {finalProducts.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-300 text-center shadow-sm">
                                <div className="text-4xl mb-4 opacity-50">🧐</div>
                                <h4 className="text-[#020617] font-black text-lg mb-2">No encontramos resultados</h4>
                                <button
                                    className="text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-orange-600 transition-colors"
                                    onClick={() => setFilters({ leagues: [], minPrice: 0, maxPrice: 999999 })}
                                >
                                    Limpiar filtros
                                </button>
                            </div>
                        ) : (
                            // CAMBIO RADICAL: Quitamos 'AnimatePresence' y 'layout' del padre.
                            // Esto evita que las cards se queden "a medias" o transparentes.
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                                {finalProducts.map((product) => (
                                    // Animación de entrada simple y directa: Opacity 0 -> 1
                                    <motion.div 
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                    >
                                        <Card product={product} />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* MOBILE DRAWER (Mantenemos la animación aquí porque es un overlay) */}
            <AnimatePresence>
                {isMobileFiltersOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsMobileFiltersOpen(false)}
                            className="fixed inset-0 bg-[#020617]/50 backdrop-blur-sm z-[150]"
                        />
                        <motion.div 
                            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
                            className="fixed inset-y-0 left-0 w-[320px] bg-white z-[160] shadow-2xl flex flex-col"
                        >
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                <h3 className="font-black text-[#020617] uppercase text-sm tracking-widest">Filtros</h3>
                                <button onClick={() => setIsMobileFiltersOpen(false)} className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-slate-500 shadow-sm">&times;</button>
                            </div>
                            <div className="p-6 overflow-y-auto flex-grow">
                                <FilterSidebar 
                                    allProducts={baseProducts} 
                                    activeFilters={filters} 
                                    onFilterChange={setFilters} 
                                />
                            </div>
                            <div className="p-6 border-t border-slate-100">
                                <button 
                                    onClick={() => setIsMobileFiltersOpen(false)}
                                    className="w-full py-4 bg-[#020617] text-white rounded-lg font-bold uppercase tracking-widest text-xs"
                                >
                                    Ver Resultados
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Catalog;