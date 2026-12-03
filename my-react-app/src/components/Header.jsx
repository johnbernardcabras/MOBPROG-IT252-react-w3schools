import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export default function Header({ activeRoute, onNavigate }) {
  const { theme, dispatch } = useContext(ThemeContext);

  const navBtnStyle = (route) => ({
    backgroundColor: activeRoute === route ? '#22c55e' : 'transparent',
    color: activeRoute === route ? '#0a0a0a' : '#f3f4f6',
    border: '1px solid #22c55e',
    padding: '6px 14px',
    borderRadius: '999px',
    cursor: 'pointer',
    fontWeight: '600',
  });

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        padding: '1.25rem 2rem',
        backgroundColor: '#0f172a',
        borderBottom: '1px solid #1e293b',
      }}
    >
      <div>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#22c55e' }}>
          John Bernard S. Cabras
        </h1>
        <small style={{ color: '#94a3b8' }}>@softcopiess • jscabras@student.apc.edu.ph</small>
      </div>

      <nav style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button type="button" style={navBtnStyle('home')} onClick={() => onNavigate('home')}>
          Home
        </button>
        <button type="button" style={navBtnStyle('projects')} onClick={() => onNavigate('projects')}>
          Projects
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          style={{
            backgroundColor: '#1e293b',
            color: '#f3f4f6',
            border: '1px solid #334155',
            padding: '6px 12px',
            borderRadius: '999px',
            cursor: 'pointer',
          }}
        >
          {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </nav>
    </header>
  );
}
