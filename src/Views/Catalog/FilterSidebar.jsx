import React from 'react';
import { motion } from 'motion/react';

const FilterSidebar = ({ allProducts, activeFilters, onFilterChange }) => {
    const uniqueLeagues = [...new Set(allProducts.map(p => p.league))].sort();

    const handleCheckboxChange = (league) => {
        const currentLeagues = activeFilters.leagues;
        const newLeagues = currentLeagues.includes(league)
            ? currentLeagues.filter(l => l !== league)
            : [...currentLeagues, league];
        
        onFilterChange({ ...activeFilters, leagues: newLeagues });
    };

    const handlePriceChange = (e) => {
        onFilterChange({ ...activeFilters, [e.target.name]: Number(e.target.value) });
    };

    return (
        <div className="flex flex-col gap-8">
            
            {/* --- SECCIÓN PRECIO --- */}
            <div>
                <h5 className="text-[#020617] font-black uppercase text-xs tracking-[0.2em] mb-4 flex items-center gap-2">
                    Precio <span className="text-[9px] text-slate-400 bg-slate-100 px-2 rounded">USD</span>
                </h5>
                
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">$</span>
                        <input 
                            type="number" 
                            name="minPrice" 
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-6 pr-2 text-xs font-bold text-[#020617] outline-none focus:border-primary transition-colors"
                            placeholder="0" 
                            value={activeFilters.minPrice || ''} 
                            onChange={handlePriceChange}
                        />
                    </div>
                    <span className="text-slate-300">-</span>
                    <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">$</span>
                        <input 
                            type="number" 
                            name="maxPrice" 
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-6 pr-2 text-xs font-bold text-[#020617] outline-none focus:border-primary transition-colors"
                            placeholder="Max" 
                            value={activeFilters.maxPrice || ''} 
                            onChange={handlePriceChange}
                        />
                    </div>
                </div>
            </div>

            {/* DIVISOR HORIZONTAL */}
            <div className="h-px w-full bg-slate-200" />

            {/* --- SECCIÓN CATEGORÍAS --- */}
            <div>
                <h5 className="text-[#020617] font-black uppercase text-xs tracking-[0.2em] mb-5">
                    Ligas / Equipos
                </h5>
                <div className="space-y-1">
                    {uniqueLeagues.map(league => {
                        const isChecked = activeFilters.leagues.includes(league);
                        return (
                            <motion.label 
                                key={league} 
                                className="flex items-center gap-3 cursor-pointer group py-1.5"
                                whileHover={{ x: 2 }}
                                // AGREGADO: Conectamos la función para que el filtro funcione
                                onClick={(e) => {
                                    e.preventDefault(); 
                                    handleCheckboxChange(league);
                                }}
                            >
                                {/* Checkbox Custom */}
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                    isChecked 
                                    ? 'bg-[#020617] border-[#020617]' 
                                    : 'bg-white border-slate-300 group-hover:border-primary'
                                }`}>
                                    {isChecked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>}
                                </div>

                                <span className={`text-xs font-bold uppercase tracking-wide transition-colors ${
                                    isChecked ? 'text-[#020617]' : 'text-slate-500 group-hover:text-primary'
                                }`}>
                                    {league}
                                </span>
                            </motion.label>
                        );
                    })}
                </div>
            </div>

            {/* DIVISOR HORIZONTAL */}
            <div className="h-px w-full bg-slate-200" />

            {/* Botón Reset */}
            <button 
                className="w-full py-3 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                onClick={() => onFilterChange({ leagues: [], minPrice: 0, maxPrice: 999999 })}
            >
                Restablecer Filtros
            </button>
        </div>
    );
};

export default FilterSidebar;