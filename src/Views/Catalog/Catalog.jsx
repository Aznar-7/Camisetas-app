import { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { products } from '../../data/products';
import Card from '../../Components/Card/Card';
import FilterSidebar from './FilterSidebar';
import './Catalog.css';

export const Catalog = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');

  const [baseProducts, setBaseProducts] = useState([]);
  const [pageTitle, setPageTitle] = useState('');

  const [filters, setFilters] = useState({
    leagues: [],
    minPrice: 0,
    maxPrice: 999999
  });

  const [sortOrder, setSortOrder] = useState('featured');

  useEffect(() => {
    let result = [];
    let title = '';

    if (searchQuery) {
      title = `Resultados para: "${searchQuery}"`;
      const query = (searchQuery || '').toLowerCase();
      result = products.filter(p =>
        (p.team || '').toString().toLowerCase().includes(query) ||
        (p.league || '').toString().toLowerCase().includes(query) ||
        (p.tag || '').toString().toLowerCase().includes(query) ||
        (p.type || '').toString().toLowerCase().includes(query)
      );
    } else if (categoryId === 'retro') {
      title = 'Colección Retro';
      result = products.filter(p => p.isRetro === true);
    } else if (categoryId === 'ligas-europeas') {
      // Evitar incluir productos sin 'league' (antes devolvía todo)
      title = 'Ligas Europeas';
      result = products.filter(p => {
        const league = (p.league || '').toString().trim().toLowerCase();
        // incluir solo items con league definida y que no sean "selección"
        return league && league !== 'selección';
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

  const finalProducts = useMemo(() => {
    let result = [...baseProducts];

    if (filters.leagues.length > 0) {
      result = result.filter(p => filters.leagues.includes(p.league));
    }

    result = result.filter(p => {
      const price = Number(p.price) || 0;
      return price >= Number(filters.minPrice || 0) && price <= Number(filters.maxPrice || 999999);
    });

    if (sortOrder === 'low-high') result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    if (sortOrder === 'high-low') result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));

    return result;
  }, [baseProducts, filters, sortOrder]);

  return (
    <div className="catalog-page">
      <div className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 pb-3 border-bottom">
          <div className="mb-3 mb-md-0">
            <h1 className="catalog-title h3 mb-1">{pageTitle}</h1>
            <span className="text-muted small">{finalProducts.length} productos encontrados</span>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-dark d-md-none"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasFilters"
            >
              <i className="bi bi-funnel"></i> Filtros
            </button>

            <select
              className="form-select w-auto"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="featured">Más Relevantes</option>
              <option value="low-high">Menor Precio</option>
              <option value="high-low">Mayor Precio</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-3 d-none d-md-block">
            <FilterSidebar
              allProducts={baseProducts}
              activeFilters={filters}
              onFilterChange={setFilters}
            />
          </div>

          <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasFilters">
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">Filtrar por</h5>
              <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
            </div>
            <div className="offcanvas-body">
              <FilterSidebar
                allProducts={baseProducts}
                activeFilters={filters}
                onFilterChange={setFilters}
              />
            </div>
          </div>

          <div className="col-lg-9 col-md-12">
            {finalProducts.length === 0 ? (
              <div className="text-center py-5 bg-light rounded">
                <h4>No hay coincidencias 😔</h4>
                <p>Intenta ajustar tus filtros de precio o categoría.</p>
                <button
                  className="btn btn-link"
                  onClick={() => setFilters({ leagues: [], minPrice: 0, maxPrice: 999999 })}
                >
                  Limpiar todos los filtros
                </button>
              </div>
            ) : (
              <div className="grid-products">
                {finalProducts.map((product) => (
                  <Card key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;