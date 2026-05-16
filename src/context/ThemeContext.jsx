import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const overlayRef = useRef(null);

  // Apply theme to <html> data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback((e) => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = ((rect.left + rect.width / 2) / window.innerWidth) * 100 + '%';
    const originY = ((rect.top + rect.height / 2) / window.innerHeight) * 100 + '%';

    overlay.style.setProperty('--origin-x', originX);
    overlay.style.setProperty('--origin-y', originY);

    overlay.classList.add('active');

    setTimeout(() => {
      setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    }, 300);

    setTimeout(() => {
      overlay.classList.remove('active');
    }, 900);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="theme-transition-overlay" ref={overlayRef} />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
