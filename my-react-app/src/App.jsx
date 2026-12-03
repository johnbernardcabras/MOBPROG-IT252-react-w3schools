import { Suspense, lazy, useState, useTransition, useContext } from 'react';
import './styles/global.css';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import withLogger from './hoc/withLogger';

// Lazy-loaded pages for React Suspense
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));

const LoggedHome = withLogger(Home);
const LoggedProjects = withLogger(Projects);

function PortfolioLayout() {
  const { theme } = useContext(ThemeContext);
  const [activeRoute, setActiveRoute] = useState('home');
  const [isPending, startTransition] = useTransition();

  // Client-side route switching wrapped in useTransition
  const navigateTo = (route) => {
    startTransition(() => {
      setActiveRoute(route);
    });
  };

  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f9fafb',
    color: theme === 'dark' ? '#f3f4f6' : '#111827',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  };

  return (
    <div style={containerStyle}>
      <Header />

      {/* Route Navigation Bar */}
      <nav style={{ display: 'flex', gap: '1rem', justifyContent: 'center', padding: '1rem' }}>
        <button type="button" onClick={() => navigateTo('home')}>
          Home
        </button>
        <button type="button" onClick={() => navigateTo('projects')}>
          Projects
        </button>
      </nav>

      {/* Suspense boundary + Transition pending indicator */}
      <main style={{ opacity: isPending ? 0.6 : 1 }}>
        <Suspense fallback={<p>Loading page...</p>}>
          {activeRoute === 'home' ? <LoggedHome /> : <LoggedProjects />}
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioLayout />
    </ThemeProvider>
  );
}
