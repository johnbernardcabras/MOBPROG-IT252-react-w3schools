import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

export default function Header() {
  const { theme, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>John Bernard S. Cabras</h1>
      <nav className={styles.nav}>
        <a href="#home" className={styles.navLink}>Home</a>
        <a href="#projects" className={styles.navLink}>Projects</a>
        <a href="#contact" className={styles.navLink}>Contact</a>
        <button type="button" onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          Theme: {theme}
        </button>
      </nav>
    </header>
  );
}
