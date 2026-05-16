import { useState } from 'react';

const TABS = [
  { company: 'Onlinedox',       period: 'Jan 2025 – Jun 2025', color: '#4F6EF7' },
  { company: 'GoFarmlyConnect', period: 'Jul 2025 – Mar 2026', color: '#10B981' },
];

const PANELS = [
  {
    role: 'Full Stack Developer, Project Lead (Contract)',
    company: 'Onlinedox',
    color: '#4F6EF7',
    period: 'Jan 2025 – Jun 2025',
    location: 'Remote',
    borderColor: '#4F6EF7',
    badgeStyle: {
      background: 'rgba(79,110,247,0.1)',
      color: '#4F6EF7',
      border: '1px solid rgba(79,110,247,0.2)',
    },
    bullets: [
      'Architected a blockchain-backed document verification system ensuring tamper-proof audit trails for tax compliance filings.',
      'Implemented CI/CD deployment workflows and JWT/OAuth security; reduced deployment time by 40% through containerisation.',
      'Led full stack development handling large volumes of financial data; coordinated teamwork using Agile/Scrum and GitHub.',
    ],
    primaryTags: ['React.js', 'Node.js', 'Blockchain'],
    secondaryTags: ['MongoDB', 'REST APIs', 'CI/CD', 'TypeScript', 'Razorpay'],
  },
  {
    role: 'Full Stack Developer (Contract)',
    company: 'GoFarmlyConnect',
    color: '#10B981',
    period: 'Jul 2025 – Mar 2026',
    location: 'Remote',
    borderColor: '#10B981',
    badgeStyle: {
      background: 'rgba(16,185,129,0.1)',
      color: '#10B981',
      border: '1px solid rgba(16,185,129,0.2)',
    },
    bullets: [
      'Built B2B import-export platform with data-driven order management system and admin analytics dashboards.',
      'Processed 10,000+ trade records with structured data cleaning and robust ETL pipelines.',
      'Deployed scalable back end on Heroku and AWS, reducing average API response time by 20%.',
    ],
    primaryTags: ['React.js', 'Node.js', 'AWS'],
    secondaryTags: ['TypeScript', 'MongoDB', 'SQL', 'Heroku'],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section className="experience-section" id="experience">
      <div className="experience-inner">
        <div className="experience-header">
          <span className="section-label">Work Experience</span>
          <h2 className="experience-title">Where I've shipped<br/>real products.</h2>
        </div>

        <div className="exp-layout">
          {/* Sidebar tabs */}
          <div className="exp-sidebar">
            {TABS.map((tab, i) => (
              <button
                key={i}
                className={`exp-tab${active === i ? ' active' : ''}`}
                onClick={() => setActive(i)}
                style={
                  active === i
                    ? { borderColor: `${tab.color}40`, background: `${tab.color}15` }
                    : { borderColor: 'transparent', background: 'transparent' }
                }
              >
                <span
                  className="exp-tab-dot"
                  style={{ background: active === i ? tab.color : 'var(--border-strong)' }}
                />
                <div className="exp-tab-content">
                  <div
                    className="exp-tab-company"
                    style={{ color: active === i ? 'var(--text-primary)' : 'var(--text-muted)' }}
                  >
                    {tab.company}
                  </div>
                  <div className="exp-tab-period">{tab.period}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Detail panels */}
          <div className="exp-details-container">
            {PANELS.map((panel, i) => (
              <div
                key={i}
                className={`exp-panel${active === i ? ' active' : ''}`}
                style={{ borderLeft: `3px solid ${panel.borderColor}` }}
              >
                <div className="exp-panel-header">
                  <div>
                    <h3 className="exp-role">{panel.role}</h3>
                    <p className="exp-company" style={{ color: panel.color }}>
                      {panel.company}
                      <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 8 }}>
                        · {panel.location}
                      </span>
                    </p>
                  </div>
                  <span className="exp-period-badge" style={panel.badgeStyle}>
                    {panel.period}
                  </span>
                </div>

                <ul className="exp-bullets">
                  {panel.bullets.map((b, j) => (
                    <li key={j} className="exp-bullet">{b}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {panel.primaryTags.map(t => (
                    <span key={t} className="exp-tag primary">{t}</span>
                  ))}
                  {panel.secondaryTags.map(t => (
                    <span key={t} className="exp-tag secondary">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
