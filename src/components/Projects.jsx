import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

// GitHub brand SVG (not available in this lucide-react version)
const GithubIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

const PROJECTS = [
  {
    id: 'leadmind', num: '01', title: 'LeadMind',
    desc: 'AI-powered sales lead intelligence & outreach platform',
    tags: ['Next.js', 'FastAPI', 'LangGraph'],
    accent: { color: '#4F6EF7', bg: 'rgba(79,110,247,0.1)', border: 'rgba(79,110,247,0.3)', glow: 'rgba(79,110,247,0.2)' },
    problem: 'Sales teams wasted hours manually researching leads, writing cold emails, and tracking follow-ups across disconnected tools.',
    solution: 'Built a 5-stage LangGraph multi-agent pipeline: Research → Intent Qualification → Email Strategy → Follow-up Timing → CRM Logging, with auto SMTP detection and real-time open/click tracking.',
    impact: 'Processes bulk CSV leads end-to-end automatically. Drag-and-drop email designer with merge fields and live preview. Multi-tenant JWT auth.',
    stackFull: ['Next.js', 'FastAPI', 'LangGraph', 'MongoDB', 'Ollama LLM', 'Cloudinary'],
    mockupGradient: 'linear-gradient(135deg,#4F6EF7 0%,#8B5CF6 100%)',
    mockupType: 'dashboard', meta: '✦ AI/ML · 2026',
    githubUrl: 'https://github.com/Vinayak0987/LeadMind',
    liveUrl: null,
  },
  {
    id: 'caresync', num: '02', title: 'CareSync',
    desc: 'AI-powered healthcare appointment booking platform',
    tags: ['TypeScript', 'Next.js', 'AI'],
    accent: { color: '#10B981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', glow: 'rgba(16,185,129,0.2)' },
    problem: 'Patients struggled to book healthcare appointments, often waiting on hold or navigating confusing portals.',
    solution: 'Built a modern web platform where an AI assistant calls patients to book appointments seamlessly, reducing friction to zero.',
    impact: 'Live in production on Vercel. Clean TypeScript codebase with MIT license. 1★ on GitHub.',
    stackFull: ['TypeScript', 'Next.js', 'Vercel', 'AI Assistant', 'Tailwind CSS'],
    mockupGradient: 'linear-gradient(135deg,#10B981 0%,#06B6D4 100%)',
    mockupType: 'mobile', meta: '✦ HealthTech · 2026',
    githubUrl: 'https://github.com/Vinayak0987/CareSync',
    liveUrl: 'https://caresync-eight.vercel.app',
  },
  {
    id: 'inventraai', num: '03', title: 'InventraAI',
    desc: 'Smart AI inventory replenishment with autonomous agents',
    tags: ['Python', 'FastAPI', 'AI Agents'],
    accent: { color: '#EC4899', bg: 'rgba(236,72,153,0.1)', border: 'rgba(236,72,153,0.3)', glow: 'rgba(236,72,153,0.2)' },
    problem: 'Businesses experienced stock-outs and over-ordering due to manual, reactive inventory management.',
    solution: 'Built an Order Generation Agent that monitors stock levels, selects best vendor by quotation, and auto-generates purchase orders using AI-driven decision logic.',
    impact: '30% reduction in operational stock-outs. Autonomous vendor selection and PO tracking with real-time dashboard.',
    stackFull: ['Python', 'FastAPI', 'AI Agents', 'REST APIs', 'PostgreSQL'],
    mockupGradient: 'linear-gradient(135deg,#EC4899 0%,#F97316 100%)',
    mockupType: 'dashboard', meta: '✦ AI/ML · 2026',
    githubUrl: 'https://github.com/Vinayak0987/InventraAI',
    liveUrl: null,
  },
  {
    id: 'trustchain', num: '04', title: 'TrustChain',
    desc: 'Blockchain-based verification and trust layer',
    tags: ['TypeScript', 'Blockchain', 'Web3'],
    accent: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', glow: 'rgba(245,158,11,0.2)' },
    problem: 'Digital credentials and records lack tamper-proof verification, making fraud and forgery trivially easy.',
    solution: 'Built a TypeScript-based blockchain verification system providing immutable trust anchors for credentials and records on-chain.',
    impact: 'Immutable on-chain audit trail. Fully typed TypeScript codebase for production reliability.',
    stackFull: ['TypeScript', 'Blockchain', 'Web3', 'Node.js', 'Smart Contracts'],
    mockupGradient: 'linear-gradient(135deg,#F59E0B 0%,#EF4444 100%)',
    mockupType: 'fintech', meta: '✦ Web3 · 2026',
    githubUrl: 'https://github.com/Vinayak0987/TrustChain',
    liveUrl: null,
  },
];

function Mockup({ type }) {
  if (type === 'dashboard') return (
    <div className="mockup-dashboard">
      <div style={{ display:'flex', gap:8, marginBottom:4 }}>
        {[70,45,80].map((h,i)=>(
          <div key={i} style={{flex:1,height:h,borderRadius:6,background:'rgba(255,255,255,0.1)',padding:6,display:'flex',alignItems:'flex-end'}}>
            <div style={{fontSize:10,color:'rgba(255,255,255,0.6)',fontFamily:'monospace'}}>—</div>
          </div>
        ))}
      </div>
      {[85,60,40].map((w,i)=><div key={i} style={{height:6,borderRadius:3,width:`${w}%`,background:'rgba(255,255,255,0.1)'}}/>)}
      <div style={{marginTop:'auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:6}}>
        {[0,1].map(i=><div key={i} style={{height:36,borderRadius:6,background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.08)'}}/>)}
      </div>
    </div>
  );
  if (type === 'mobile') return (
    <div className="mockup-mobile">
      <div style={{width:60,height:60,borderRadius:16,background:'rgba(255,255,255,0.15)',marginBottom:4}}/>
      {[70,55,80].map((w,i)=><div key={i} style={{height:5,borderRadius:3,width:`${w}%`,background:'rgba(255,255,255,0.1)'}}/>)}
      <div style={{marginTop:8,width:'80%',height:32,borderRadius:16,background:'rgba(255,255,255,0.2)'}}/>
    </div>
  );
  if (type === 'fintech') return (
    <div className="mockup-fintech">
      <div style={{display:'flex',alignItems:'flex-end',gap:4,height:80}}>
        {[30,50,40,70,55,80,60].map((h,i)=>(
          <div key={i} style={{flex:1,height:`${h}%`,borderRadius:'3px 3px 0 0',background:`rgba(255,255,255,${0.08+i*0.02})`}}/>
        ))}
      </div>
      {[90,65].map((w,i)=><div key={i} style={{height:5,borderRadius:3,width:`${w}%`,background:'rgba(255,255,255,0.12)'}}/>)}
    </div>
  );
  return null;
}

export default function Projects() {
  const [activeId, setActiveId] = useState(null);
  const enter = id => { if (window.innerWidth >= 768) setActiveId(id); };
  const leave = ()  => { if (window.innerWidth >= 768) setActiveId(null); };
  const click = id  => { if (window.innerWidth < 768) setActiveId(p => p===id ? null : id); };

  return (
    <section className="projects-section" id="work">
      <div className="projects-inner">
        <div className="projects-header">
          <span className="section-label">Selected Work</span>
          <div className="projects-header-flex">
            <h2 className="projects-title">Projects that<br/>ship and scale.</h2>
            <p className="projects-desc">Real problems. Real solutions. Production-grade code.</p>
          </div>
        </div>

        <div className="projects-list">
          {PROJECTS.map(proj => (
            <div
              key={proj.id}
              className={`project-item${activeId===proj.id?' is-active':''}`}
              style={{'--accent-color':proj.accent.color,'--accent-bg':proj.accent.bg,'--accent-border':proj.accent.border,'--accent-glow':proj.accent.glow}}
              onMouseEnter={()=>enter(proj.id)}
              onMouseLeave={leave}
            >
              <div className="project-row" onClick={()=>click(proj.id)}>
                <span className="proj-num">{proj.num}</span>
                <div className="proj-title-wrap"><h3>{proj.title}</h3><p>{proj.desc}</p></div>
                <div className="tech-tags-list" style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                  {proj.tags.map(t=><span key={t} className="tech-tag">{t}</span>)}
                </div>
                <div className="proj-links" onClick={e=>e.stopPropagation()}>
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-link-btn" aria-label="GitHub">
                    <GithubIcon size={16}/>
                  </a>
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="proj-link-btn" aria-label="Live demo">
                      <ExternalLink size={16} strokeWidth={2}/>
                    </a>
                  )}
                </div>
                <div className="proj-arrow">→</div>
              </div>

              <div className="project-details">
                <div className="project-details-inner">
                  <div className="proj-case-study">
                    {[['Problem',proj.problem],['Solution',proj.solution],['Impact',proj.impact]].map(([lbl,txt])=>(
                      <div key={lbl}><div className="proj-section-title">{lbl}</div><p>{txt}</p></div>
                    ))}
                    <div>
                      <div className="proj-section-title">Tech Stack</div>
                      <div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:6}}>
                        {proj.stackFull.map(t=><span key={t} className="tech-tag">{t}</span>)}
                      </div>
                    </div>
                    <div className="proj-detail-links">
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-link-btn">
                        <GithubIcon size={14}/> View on GitHub
                      </a>
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="proj-detail-link-btn proj-detail-link-btn--live">
                          <ExternalLink size={14} strokeWidth={2}/> Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="proj-mockup-col">
                    <div className="proj-mockup-wrapper">
                      <div className="proj-mockup-top" style={{background:proj.mockupGradient}}>
                        <div className="proj-mockup-chrome">
                          <span style={{background:'#FF5F56'}}/><span style={{background:'#FFBD2E'}}/><span style={{background:'#27C93F'}}/>
                        </div>
                        <Mockup type={proj.mockupType}/>
                      </div>
                      <div className="proj-mockup-bottom">
                        <div style={{display:'flex',gap:6}}>
                          {proj.tags.map(t=><span key={t} className="tech-tag">{t}</span>)}
                        </div>
                      </div>
                    </div>
                    <div className="proj-meta-pill">{proj.meta}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
