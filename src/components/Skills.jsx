const SKILLS = [
  { icon:'⬡', label:'Frontend', tools:'React, Next.js, TypeScript', ctx:'Building responsive, high-performance interfaces',       iconStyle:{ background:'rgba(79,110,247,0.1)', color:'#4F6EF7', border:'1px solid rgba(79,110,247,0.15)' } },
  { icon:'⬢', label:'Backend',  tools:'Node.js, FastAPI, PostgreSQL', ctx:'Designing scalable APIs and data systems',             iconStyle:{ background:'rgba(16,185,129,0.1)', color:'#10B981', border:'1px solid rgba(16,185,129,0.15)' } },
  { icon:'◈', label:'AI / ML',  tools:'TensorFlow, Scikit-learn, NLP', ctx:'Developing predictive models and intelligent pipelines', iconStyle:{ background:'rgba(236,72,153,0.1)', color:'#EC4899', border:'1px solid rgba(236,72,153,0.15)' } },
  { icon:'◉', label:'DevOps',   tools:'AWS, Docker, CI/CD', ctx:'Deploying and scaling production systems',                     iconStyle:{ background:'rgba(245,158,11,0.1)', color:'#F59E0B', border:'1px solid rgba(245,158,11,0.15)' } },
];

const TOOLS = ['VS Code','Git','Figma','Notion','Linear','Postman','Chrome DevTools','iTerm'];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <div className="skills-header">
          <span className="section-label">Toolkit</span>
          <h2 className="skills-title">Technologies powering my work</h2>
        </div>

        <div className="skills-grid">
          {SKILLS.map(skill => (
            <div key={skill.label} className="skill-card">
              <div className="skill-card-icon" style={skill.iconStyle}>{skill.icon}</div>
              <h3>{skill.label}</h3>
              <div className="skill-list">
                <span className="skill-tools">{skill.tools}</span>
              </div>
              <p className="skill-context">{skill.ctx}</p>
            </div>
          ))}
        </div>

        <div className="daily-drivers">
          <p className="daily-drivers-label">Daily Drivers</p>
          <div className="tools-list">
            {TOOLS.map(t => <span key={t} className="tool-tag">{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
