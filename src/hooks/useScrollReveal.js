import { useEffect, useRef } from 'react';

/**
 * Attach scroll-reveal to a container ref.
 * Adds 'reveal' class to each matched selector, then 'visible' when in view.
 */
export function useScrollReveal(selectors = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current || document;
    const combined = selectors.join(', ');
    if (!combined) return;

    const els = Array.from(container.querySelectorAll(combined));
    els.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    els.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
