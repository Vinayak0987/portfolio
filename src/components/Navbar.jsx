import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_SECTIONS = ['hero', 'work', 'about', 'experience', 'contact'];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navRef = useRef(null);
  const lastScrollY = useRef(0);
  const activeId = useActiveSection(NAV_SECTIONS);

  // Scroll hide/show + shadow
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    nav.style.transition =
      'transform 0.4s cubic-bezier(0.76,0,0.24,1), box-shadow 0.3s ease, background 0.6s ease, border-color 0.6s ease';

    const handleScroll = () => {
      const currentY = window.scrollY;
      nav.style.boxShadow = currentY > 80 ? '0 1px 40px rgba(0,0,0,0.15)' : 'none';
      if (currentY > lastScrollY.current && currentY > 200) {
        nav.style.transform = 'translateY(-100%)';
      } else {
        nav.style.transform = 'translateY(0)';
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll for anchor links
  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <nav className="navbar" id="navbar" ref={navRef}>
      <div className="nav-inner">
        <div className="nav-left">
          <a href="#hero" className="nav-logo" onClick={e => handleAnchorClick(e, '#hero')}>
            Vinayak<span className="dot">.</span>
          </a>
          <ul className="nav-links">
            {[
              { href: '#work', label: 'Work' },
              { href: '#about', label: 'About' },
              { href: '#experience', label: 'Experience' },
              { href: '#contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link${activeId === href.slice(1) ? ' active' : ''}`}
                  onClick={e => handleAnchorClick(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="nav-right">
          <a href="#contact" className="nav-connect-btn" onClick={e => handleAnchorClick(e, '#contact')}>
            Let's Connect ↗
          </a>
          <button className="theme-toggle" id="themeToggle" aria-label="Toggle theme" onClick={toggleTheme}>
            {/* Moon icon — show in dark mode */}
            <svg
              className="toggle-icon toggle-moon"
              style={{ display: isDark ? 'block' : 'none' }}
              xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
            {/* Sun icon — show in light mode */}
            <svg
              className="toggle-icon toggle-sun"
              style={{ display: isDark ? 'none' : 'block' }}
              xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2m-15.66 5.66-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
