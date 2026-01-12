import React from 'react';

const FilterSidebar = ({ allProducts, activeFilters, onFilterChange }) => {
  
  // 1. Extraemos las Ligas únicas de los productos disponibles
  // Esto hace que si agregas una camiseta de la "Bundesliga" mañana, el filtro aparezca solo.
  const uniqueLeagues = [...new Set(allProducts.map(p => p.league))].sort();

  const handleCheckboxChange = (league) => {
    const currentLeagues = activeFilters.leagues;
    let newLeagues;

    if (currentLeagues.includes(league)) {
      newLeagues = currentLeagues.filter(l => l !== league); // Quitar
    } else {
      newLeagues = [...currentLeagues, league]; // Agregar
    }
    
    onFilterChange({ ...activeFilters, leagues: newLeagues });
  };

  const handlePriceChange = (e) => {
    onFilterChange({ ...activeFilters, [e.target.name]: Number(e.target.value) });
  };

  return (
    <div className="filter-sidebar">
      
      {/* SECCIÓN PRECIO */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Precio</h5>
        <div className="d-flex align-items-center gap-2">
          <input 
            type="number" 
            name="minPrice" 
            className="form-control form-control-sm" 
            placeholder="Min"
            value={activeFilters.minPrice}
            onChange={handlePriceChange}
          />
          <span>-</span>
          <input 
            type="number" 
            name="maxPrice" 
            className="form-control form-control-sm" 
            placeholder="Max" 
            value={activeFilters.maxPrice}
            onChange={handlePriceChange}
          />
        </div>
      </div>

      <hr />

      {/* SECCIÓN LIGAS */}
      <div className="filter-group mb-4">
        <h5 className="filter-title">Ligas / Categoría</h5>
        <div className="filter-list">
          {uniqueLeagues.map(league => (
            <div key={league} className="form-check">
              <input 
                className="form-check-input" 
                type="checkbox" 
                id={`filter-${league}`}
                checked={activeFilters.leagues.includes(league)}
                onChange={() => handleCheckboxChange(league)}
              />
              <label className="form-check-label" htmlFor={`filter-${league}`}>
                {league}
              </label>
            </div>
          ))}
        </div>
      </div>

      <hr />

      {/* BOTÓN LIMPIAR */}
      <button 
        className="btn btn-outline-dark btn-sm w-100"
        onClick={() => onFilterChange({ leagues: [], minPrice: 0, maxPrice: 999999 })}
      >
        Limpiar Filtros
      </button>

    </div>
  );
};

export default FilterSidebar;