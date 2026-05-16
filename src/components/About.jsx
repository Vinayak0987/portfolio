import { useEffect, useRef } from 'react';

const ARCH_NODES = {
  input: [
    { delay:0,   icon:'monitor', label:'Client App',    sub:'React / Next.js',     tooltip:'React/Next.js frontend with SSR, ISR, and optimized bundle delivery via CDN.' },
    { delay:120, icon:'layers',  label:'Data Sources',  sub:'APIs · Files · DB',   tooltip:'External REST APIs, CSV data pipelines, and webhook ingestion for real-time events.' },
    { delay:240, icon:'shield',  label:'Auth',          sub:'JWT · OAuth 2.0',     tooltip:'JWT-based stateless auth with OAuth 2.0 social login and role-based access control.' },
  ],
  proc: [
    { delay:480, icon:'grid',    label:'REST API',      sub:'Node · Express',      tooltip:'Node.js/Express REST API with rate limiting, Redis caching, and OpenAPI documentation.', accent:false },
    { delay:600, icon:'sun',     label:'AI / ML Engine',sub:'Python · PyTorch',    tooltip:'PyTorch/scikit-learn models served via FastAPI. Async inference with 10× optimized pipelines.', accent:true  },
    { delay:720, icon:'db',      label:'Database',      sub:'PostgreSQL · Redis',  tooltip:'PostgreSQL primary store with Redis cache layer. Automated backups and read replicas.', accent:false },
  ],
  output: [
    { delay:960,  icon:'bar',    label:'Analytics',     sub:'Dashboards',          tooltip:'Real-time dashboards built with Recharts. Custom aggregation pipelines and scheduled reports.' },
    { delay:1080, icon:'pulse',  label:'Live Product',  sub:'Deployed · CI/CD',   tooltip:'CI/CD via GitHub Actions. Zero-downtime deployments to Vercel/AWS with health monitoring.' },
    { delay:1200, icon:'users',  label:'Real Users',    sub:'Impact at Scale',     tooltip:'Monitored with Datadog APM and Mixpanel. Real usage data drives every iteration.' },
  ],
};

const ICONS = {
  monitor: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>,
  layers:  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>,
  shield:  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  grid:    <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 4v16"/></>,
  sun:     <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>,
  db:      <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>,
  bar:     <path d="M18 20V10M12 20V4M6 20v-6"/>,
  pulse:   <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>,
  users:   <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
};

function ArchNode({ node, onShow, onHide }) {
  return (
    <div
      className={`arch-node arch-node--in${node.accent ? ' arch-node--accent' : ''}`}
      data-delay={node.delay}
      tabIndex="0"
      onMouseEnter={() => onShow(node)}
      onMouseLeave={onHide}
      onFocus={() => onShow(node)}
      onBlur={onHide}
    >
      <div className="arch-node-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          {ICONS[node.icon]}
        </svg>
      </div>
      <div className="arch-node-text">
        <strong>{node.label}</strong>
        <span>{node.sub}</span>
      </div>
      <div className="arch-node-glow"/>
      {node.accent && <div className="accent-pulse-ring"/>}
    </div>
  );
}

function Connector({ delay, altDelay }) {
  return (
    <div className="arch-connector" data-delay={delay}>
      <div className="conn-track">
        <div className="conn-dot conn-dot--1"/>
        <div className="conn-dot conn-dot--2" style={altDelay ? { animationDelay: altDelay } : undefined}/>
      </div>
      <svg className="conn-arrow" width="10" height="6" viewBox="0 0 10 6">
        <path d="M0 0.5 L5 5.5 L10 0.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

export default function About() {
  const diagramRef = useRef(null);
  const tooltipRef = useRef(null);
  const activeNodeRef = useRef(null);
  const rafRef = useRef(null);
  const mousePos = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const diagram = diagramRef.current;
    const tooltip = tooltipRef.current;
    if (!diagram || !tooltip) return;

    const targets = Array.from(diagram.querySelectorAll('[data-delay]'));
    targets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.45s cubic-bezier(0.4,0,0.2,1), transform 0.45s cubic-bezier(0.4,0,0.2,1)';
    });

    const entranceObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        targets.forEach(el => {
          const delay = parseInt(el.dataset.delay || 0, 10);
          setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, delay);
        });
        entranceObs.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    entranceObs.observe(diagram);

    // Proximity effect
    const allNodes = Array.from(diagram.querySelectorAll('.arch-node'));
    const onMove = e => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    document.addEventListener('mousemove', onMove, { passive: true });

    function proximityLoop() {
      allNodes.forEach(node => {
        if (node === activeNodeRef.current || node.matches(':hover')) return;
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = mousePos.current.x - cx;
        const dy = mousePos.current.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 1) {
          const s = (1 - dist / 120) * 6;
          node.style.transform = `translate(${(-(dx / dist) * s).toFixed(2)}px,${(-(dy / dist) * s).toFixed(2)}px)`;
        } else {
          node.style.transform = '';
        }
      });
      rafRef.current = requestAnimationFrame(proximityLoop);
    }

    const proxObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { if (!rafRef.current) rafRef.current = requestAnimationFrame(proximityLoop); }
        else { if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; } allNodes.forEach(n => { n.style.transform = ''; }); }
      });
    }, { threshold: 0.05 });
    proxObs.observe(diagram);

    return () => {
      document.removeEventListener('mousemove', onMove);
      entranceObs.disconnect();
      proxObs.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const showTooltip = node => {
    const tooltip = tooltipRef.current;
    if (!tooltip || !node.tooltip) return;
    activeNodeRef.current = node;
    tooltip.textContent = node.tooltip;
    tooltip.setAttribute('aria-hidden', 'false');
    tooltip.classList.add('visible');
  };

  const hideTooltip = () => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;
    activeNodeRef.current = null;
    setTimeout(() => { tooltip.classList.remove('visible'); tooltip.setAttribute('aria-hidden', 'true'); }, 80);
  };

  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-left">
          <p className="about-overline">About Me</p>
          <h2 className="about-title">I build systems that<br/>scale, ship, and matter.</h2>
          <div className="about-divider"/>
          <p className="about-desc">
            I'm a full-stack developer and AI/ML engineer focused on building scalable systems that solve real-world
            problems — not just prototypes that look good in a deck.
          </p>
          <p className="about-desc">
            From architecting REST APIs and training ML models to crafting pixel-perfect interfaces, I own the full stack.
            My work spans production deployments, multi-agent AI pipelines, and high-performance web applications.
          </p>
          <div className="about-metrics">
            {[
              { value:'30%', label:'Reduction in operational stock-outs via ML forecasting' },
              { value:'15+', label:'Production systems shipped end-to-end' },
              { value:'10×', label:'Faster model inference through pipeline optimization' },
            ].map(m => (
              <div key={m.value} className="metric-item">
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right">
          <div className="arch-diagram" id="archDiagram" ref={diagramRef}>
            <div className="arch-header">
              <div className="arch-header-dots"><span/><span/><span/></div>
              <span className="arch-header-title">system.architecture.v2</span>
              <span className="arch-header-badge">live</span>
            </div>

            <div className="arch-body">
              {/* Input Layer */}
              <div className="arch-layer" data-layer="input">
                <div className="arch-layer-tag"><span className="layer-tag-line"/>Input Layer</div>
                <div className="arch-nodes-row">
                  {ARCH_NODES.input.map(n => <ArchNode key={n.label} node={n} onShow={showTooltip} onHide={hideTooltip}/>)}
                </div>
              </div>

              <Connector delay={360}/>

              {/* Processing Layer */}
              <div className="arch-layer" data-layer="proc">
                <div className="arch-layer-tag arch-layer-tag--mid"><span className="layer-tag-line"/>Processing Layer</div>
                <div className="arch-nodes-row">
                  {ARCH_NODES.proc.map(n => <ArchNode key={n.label} node={n} onShow={showTooltip} onHide={hideTooltip}/>)}
                </div>
              </div>

              <Connector delay={840} altDelay="1.3s"/>

              {/* Output Layer */}
              <div className="arch-layer" data-layer="output">
                <div className="arch-layer-tag arch-layer-tag--out"><span className="layer-tag-line"/>Output Layer</div>
                <div className="arch-nodes-row">
                  {ARCH_NODES.output.map(n => <ArchNode key={n.label} node={n} onShow={showTooltip} onHide={hideTooltip}/>)}
                </div>
              </div>
            </div>

            <div className="arch-status" data-delay={1320}>
              <span className="arch-status-dot"/>
              <span className="arch-status-text">All systems operational</span>
              <span className="arch-status-sep">·</span>
              <span className="arch-status-time">Last deploy: 2h ago</span>
            </div>

            <div className="arch-tooltip" id="archTooltip" ref={tooltipRef} role="tooltip" aria-hidden="true"/>
          </div>
        </div>
      </div>
    </section>
  );
}
