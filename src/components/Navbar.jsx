import React, { useState, useRef, useEffect } from 'react';

const NAV_PAGES = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'panorama', label: 'Causas' },
  { id: 'importancia', label: 'Importancia' },
  { id: 'alumnos', label: 'Alumnos' },
  { id: 'profesores', label: 'Docentes' },
  { id: 'dinamicas', label: 'Dinámicas' },
  { id: 'test', label: 'Test' },
  { id: 'decalogo', label: 'Decálogo' },
  { id: 'muro', label: 'Muro' },
];

const SEARCH_INDEX = [
  { label: 'Inicio — Portada y Panorama General', anchor: 'inicio', short: 'Inicio', keywords: 'inicio portada bienvenida estadisticas' },
  { label: 'Causas & Pérdida de Identidad', anchor: 'panorama', short: 'Causas', keywords: 'causas perdida verguenza linguistica acento homogeneizacion digital abuelos mitos' },
  { label: 'Importancia de la Pertenencia', anchor: 'importancia', short: 'Importancia', keywords: 'importancia pilares autoestima salud emocional bullying creatividad territorio' },
  { label: 'Zona Estudiantil (Alumnos)', anchor: 'alumnos', short: 'Alumnos', keywords: 'alumnos estudiantes retos semanales siembra tu raiz espejo' },
  { label: 'Guía para Docentes (Profesores)', anchor: 'profesores', short: 'Docentes', keywords: 'profesores docentes aula inclusiva autodiagnostico checklist' },
  { label: 'Dinámicas de Aula Interculturales', anchor: 'dinamicas', short: 'Dinámicas', keywords: 'dinamicas arbol raices vivas capsula tiempo sabios feria sabores taller estereotipos' },
  { label: 'Test: Mi Brújula Cultural', anchor: 'test', short: 'Test', keywords: 'test brujula cultural autoevaluacion diagnostico preguntas' },
  { label: 'Decálogo Escolar Imprimible', anchor: 'decalogo', short: 'Decálogo', keywords: 'decalogo principios cartel imprimir compromiso institucional' },
  { label: 'El Muro de las Semillas', anchor: 'muro', short: 'Muro', keywords: 'muro semillas compromisos mensajes participativo' },
];

export default function Navbar({ activePage = 'inicio', navigateTo }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(SEARCH_INDEX);
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  const currentTopic = SEARCH_INDEX.find((item) => item.anchor === activePage) || SEARCH_INDEX[0];

  const handleSearch = (value) => {
    setQuery(value);
    if (!value.trim()) {
      setResults(SEARCH_INDEX);
      return;
    }
    const q = value.toLowerCase();
    const matched = SEARCH_INDEX.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
    setResults(matched);
  };

  const handleSelect = (pageId) => {
    if (navigateTo) navigateTo(pageId);
    setQuery('');
    setResults(SEARCH_INDEX);
    setSearchOpen(false);
  };

  const openSearch = () => {
    setSearchOpen(true);
    setResults(SEARCH_INDEX);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    setResults(SEARCH_INDEX);
  };

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        closeSearch();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeSearch();
    if (e.key === 'Enter' && results.length > 0) handleSelect(results[0].anchor);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <a
          href="#inicio"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('inicio');
          }}
        >
          <div className="logo-icon-wrap">
            <img src="/images/logo-emblema.jpg" alt="Logo Sembrando Identidad" className="logo-img" />
          </div>
          <div className="brand-text">
            <span className="brand-name">Sembrando</span>
            <span className="brand-subtitle">Identidad &amp; Pertenencia</span>
          </div>
        </a>

        <nav className="main-nav" aria-label="Páginas principales">
          {NAV_PAGES.map((page) => {
            const isActive = activePage === page.id;
            return (
              <a
                key={page.id}
                href={`#${page.id}`}
                className={isActive ? 'active' : ''}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(page.id);
                }}
              >
                {page.label}
              </a>
            );
          })}
        </nav>

        {/* Barra de búsqueda con indicador de página actual */}
        <div className="nav-search-wrap" ref={wrapRef}>
          {searchOpen ? (
            <div className="nav-search-expanded">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="search-icon-inline">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="nav-search-input"
                placeholder={`En ${currentTopic.short} · Ir a otra página…`}
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button type="button" className="search-close-btn" onClick={closeSearch} aria-label="Cerrar búsqueda">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              {results.length > 0 && (
                <div className="nav-search-dropdown">
                  {results.map((item, idx) => {
                    const isCurrent = item.anchor === activePage;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`nav-search-result ${isCurrent ? 'is-current' : ''}`}
                        onClick={() => handleSelect(item.anchor)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="result-arrow">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                        <span>{item.label}</span>
                        {isCurrent ? (
                          <span className="result-current-badge">Página actual</span>
                        ) : (
                          <span className="result-section-tag">#{item.anchor}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
              {query.trim() && results.length === 0 && (
                <div className="nav-search-dropdown">
                  <div className="nav-search-empty">Sin resultados para «{query}»</div>
                </div>
              )}
            </div>
          ) : (
            <button type="button" className="nav-search-btn" onClick={openSearch} aria-label="Buscar página">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span>Buscar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
