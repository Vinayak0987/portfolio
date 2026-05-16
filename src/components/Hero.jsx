import { useEffect, useRef } from 'react';

export default function Hero() {
  const tegakiRef = useRef(null);
  const initialized = useRef(false);

  // Staggered AOS entrance after page loader
  useEffect(() => {
    document.body.classList.add('js-ready');
    const els = document.querySelectorAll('[data-aos]');
    const timer = setTimeout(() => {
      els.forEach(el => {
        const delay = parseInt(el.dataset.aos || 0, 10);
        setTimeout(() => el.classList.add('aos-in'), delay);
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Tegaki handwriting animation
  useEffect(() => {
    if (initialized.current || !tegakiRef.current) return;
    initialized.current = true;

    import('https://esm.sh/tegaki@0.15.0/core').then(async ({ TegakiEngine }) => {
      const { default: caveat } = await import('https://esm.sh/tegaki@0.15.0/fonts/caveat');
      if (tegakiRef.current) {
        new TegakiEngine(tegakiRef.current, {
          text: "Hi, I'm Vinayak Maurya",
          font: caveat,
          time: { mode: 'uncontrolled', speed: 1.6, loop: false, delay: 2 },
        });
      }
    }).catch(() => {
      if (tegakiRef.current) {
        tegakiRef.current.textContent = "Hi, I'm Vinayak Maurya";
      }
    });
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background layers */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-glow hero-bg-glow--1" />
        <div className="hero-bg-glow hero-bg-glow--2" />
        <div className="hero-bg-grid" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-profile-group" data-aos="0">
            <div className="hero-avatar-wrapper">
              <img src="/avatar.png" alt="Vinayak Maurya" className="hero-avatar" />
            </div>
            <div className="hero-profile-details">
              <div id="hero-tegaki" className="hero-intro-text" ref={tegakiRef} />
              <p className="hero-role">
                <span className="hero-role-sep">•</span> Full-Stack Developer{' '}
                <span className="hero-role-sep">•</span> AI/ML Engineer
              </p>
              <div className="hero-socials">
                <a href="https://github.com/Vinayak0987" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </a>
                <a href="#" className="hero-social-link" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect width="4" height="12" x="2" y="9"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a href="#" className="hero-social-link" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
                <a href="#" className="hero-social-link" aria-label="LeetCode">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <h1 className="hero-headline" data-aos="160">
            I build intelligent systems that scale.
          </h1>

          <p className="hero-support" data-aos="240">
            From data to production, I create systems people rely on.
          </p>

          <div className="hero-ctas" data-aos="320">
            <a href="#work" className="hero-cta hero-cta--primary">Explore Projects →</a>
            <a href="#contact" className="hero-cta hero-cta--secondary">Contact Me</a>
            <a href="/resume (8).pdf" download className="hero-cta hero-cta--tertiary hero-cta--ghost">
              Download Resume ↓
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <div className="hero-scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
