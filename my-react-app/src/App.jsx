import { Suspense, lazy, useState, useTransition, useContext } from 'react';
import './styles/global.css';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import withLogger from './hoc/withLogger';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));

const LoggedHome = withLogger(Home);
const LoggedProjects = withLogger(Projects);

function PortfolioLayout() {
  const { theme } = useContext(ThemeContext);
  const [activeRoute, setActiveRoute] = useState('home');
  const [isPending, startTransition] = useTransition();

  const navigateTo = (route) => {
    startTransition(() => {
      setActiveRoute(route);
    });
  };

  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f8fafc',
    color: theme === 'dark' ? '#f3f4f6' : '#0f172a',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  };

  return (
    <div style={containerStyle}>
      <Header activeRoute={activeRoute} onNavigate={navigateTo} />
      <main style={{ opacity: isPending ? 0.6 : 1, padding: '2rem 1.5rem' }}>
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
