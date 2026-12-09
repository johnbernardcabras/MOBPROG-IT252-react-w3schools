import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Gallery from './components/Gallery';
import Modal from './components/Modal';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const GuestbookForm = lazy(() => import('./components/GuestbookForm'));
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const PROJECTS = [
  { id: 1, title: 'Mimic (Feynman AI) - An educational assistant app', domain: 'React / Vite / Tailwind', techStack: ['React', 'Vite', 'Tailwind'], isLive: true },
  { id: 2, title: 'Azure Ubuntu Nginx VM', domain: 'Cloud Computing', techStack: ['Azure', 'Ubuntu', 'Nginx'], isLive: true },
  { id: 3, title: 'Power Automate RPA Suite', domain: 'Automation', techStack: ['RPA', 'Excel', 'SharePoint'], isLive: true },
  { id: 4, title: 'Arduino Ultrasonic & PWM', domain: 'Hardware Prototyping', techStack: ['C++', 'HC-SR04', 'PWM'], isLive: false }
];


const PortfolioShell = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [modalTitle, setModalTitle] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode
      ? 'John Bernard Cabras | APC IT252 (Terminal Dark)'
      : 'John Bernard Cabras | APC IT252 (Light)';
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => (filter === 'ALL' ? true : p.isLive));
  }, [filter]);

  const handleSelect = useCallback((title) => {
    setModalTitle(title);
  }, []);

  const updateFilter = (next) => {
    startTransition(() => setFilter(next));
  };

  return (
    <div style={{
      backgroundColor: state.darkMode ? '#0b0e11' : '#f9fafb',
      color: state.darkMode ? '#f3f4f6' : '#111827',
      minHeight: '100vh'
    }}>
      <LegacyBadge />

      <nav className={headerStyles.navbar}>
        <span className={headerStyles.brand}>{'>_ johnbernard.cabras'}</span>
        <div className={headerStyles.links}>
          <Link to="/">Projects</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/guestbook">Guestbook</Link>
          <Link to="/resources">Resources</Link>
          <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
            {state.darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <div style={{ marginBottom: '1rem' }}>
                <button onClick={() => updateFilter('ALL')}>All Builds</button>
                <button onClick={() => updateFilter('LIVE')} style={{ marginLeft: '0.5rem' }}>Live Only</button>
                {isPending && <span> Filtering...</span>}
              </div>
              <div className="responsive-grid">
                {filteredProjects.map((proj) => (
                  <LoggedProjectCard
                    key={proj.id}
                    {...proj}
                    darkMode={state.darkMode}
                    onSelect={handleSelect}
                  />
                ))}
              </div>
            </>
          } />

          <Route path="/gallery" element={<Gallery onPreview={handleSelect} />} />

          <Route path="/guestbook" element={
            <Suspense fallback={<div>Loading Guestbook...</div>}>
              <GuestbookForm />
            </Suspense>
          } />

          <Route path="/resources" element={
            <section>
              <h2>Resource Documentation (Rubric #6)</h2>
              <ul>
                <li>W3Schools React Tutorial — ES6, JSX, Hooks, Forms, Router</li>
                <li>Vite, React Router DOM, and Dart Sass</li>
                <li>Personal screenshots &amp; project documentation by John Bernard Cabras</li>
              </ul>
            </section>
          } />
        </Routes>
      </main>

      <Modal isOpen={!!modalTitle} onClose={() => setModalTitle(null)} title={modalTitle} />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioShell />
      </Router>
    </ThemeProvider>
  );
}
