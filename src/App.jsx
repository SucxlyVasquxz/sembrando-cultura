import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import ImportanceSection from './components/ImportanceSection';
import StudentsView from './components/StudentsView';
import TeachersView from './components/TeachersView';
import ClassroomDynamics from './components/ClassroomDynamics';
import InteractiveQuiz from './components/InteractiveQuiz';
import ManifestoSection from './components/ManifestoSection';
import CommitmentWall from './components/CommitmentWall';
import Footer from './components/Footer';
import './App.css';

const PAGE_ORDER = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'panorama', label: 'Causas & Pérdida' },
  { id: 'importancia', label: 'Importancia' },
  { id: 'alumnos', label: 'Alumnos' },
  { id: 'profesores', label: 'Docentes' },
  { id: 'dinamicas', label: 'Dinámicas' },
  { id: 'test', label: 'Test: Brújula' },
  { id: 'decalogo', label: 'Decálogo Escolar' },
  { id: 'muro', label: 'Muro de Semillas' },
];

const VALID_PAGES = new Set(PAGE_ORDER.map((p) => p.id));

function getInitialPage() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'inicio';
}

function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigateTo = (pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'inicio';
    setActivePage(target);
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentIdx = PAGE_ORDER.findIndex((p) => p.id === activePage);
  const prevPage = currentIdx > 0 ? PAGE_ORDER[currentIdx - 1] : null;
  const nextPage = currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : null;

  return (
    <div className="app-wrapper">
      <Navbar activePage={activePage} navigateTo={navigateTo} />

      <main className="main-content page-transition" key={activePage}>
        {activePage === 'inicio' && <Hero navigateTo={navigateTo} />}
        {activePage === 'panorama' && <ProblemSection />}
        {activePage === 'importancia' && <ImportanceSection />}
        {activePage === 'alumnos' && <StudentsView />}
        {activePage === 'profesores' && <TeachersView />}
        {activePage === 'dinamicas' && <ClassroomDynamics />}
        {activePage === 'test' && <InteractiveQuiz navigateTo={navigateTo} />}
        {activePage === 'decalogo' && <ManifestoSection />}
        {activePage === 'muro' && <CommitmentWall />}

        {/* Navegador entre páginas */}
        <nav className="page-pager" aria-label="Navegación entre páginas">
          <div className="page-pager-inner">
            {prevPage ? (
              <button
                type="button"
                className="pager-btn pager-prev"
                onClick={() => navigateTo(prevPage.id)}
              >
                <span className="pager-dir">← Página anterior</span>
                <strong className="pager-title">{prevPage.label}</strong>
              </button>
            ) : (
              <div />
            )}

            <div className="pager-indicator">
              Página <strong>{currentIdx + 1}</strong> de {PAGE_ORDER.length}
            </div>

            {nextPage ? (
              <button
                type="button"
                className="pager-btn pager-next"
                onClick={() => navigateTo(nextPage.id)}
              >
                <span className="pager-dir">Siguiente página →</span>
                <strong className="pager-title">{nextPage.label}</strong>
              </button>
            ) : (
              <div />
            )}
          </div>
        </nav>
      </main>

      <Footer navigateTo={navigateTo} />

      {showScrollTop && (
        <button
          type="button"
          className="btn-scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Volver arriba"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="arrow-icon">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default App;
