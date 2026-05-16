import { useEffect, useRef } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const glowRef = useRef(null);

  // Page loader fade-out
  useEffect(() => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('loaded'), 1400);
    }
  }, []);

  // Cursor glow effect
  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || !window.matchMedia('(hover: hover)').matches) return;

    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0, visible = false, rafId;

    const onMove = e => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (!visible) { glow.style.opacity = '1'; visible = true; }
    };
    const onLeave = () => { glow.style.opacity = '0'; visible = false; };

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top  = glowY + 'px';
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Navbar entrance animation (inject once)
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .navbar { animation: navSlideDown 0.55s cubic-bezier(0.76,0,0.24,1) both; }
      @keyframes navSlideDown { from { opacity:0; transform:translateY(-100%); } to { opacity:1; transform:translateY(0); } }
      .nav-link.active { color: var(--text-primary); }
      .nav-link.active::after { width: 100%; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      <Loader />
      <div className="cursor-glow" ref={glowRef} />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
