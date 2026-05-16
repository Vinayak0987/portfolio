import { useRef, useState } from 'react';
import { MapPin, CheckCircle2, Laptop, Zap,Hourglass } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_PUBLIC_KEY  = 'AWeXCA5tExqFy6imX';
const EMAILJS_SERVICE_ID  = 'service_1tyr3fy';
const EMAILJS_TEMPLATE_ID = 'template_si28a4d';

const FACTS = [
  { Icon: MapPin,        label:'Location',      value:'India, IN',       valueClass:'' },
  { Icon: CheckCircle2, label:'Availability',  value:'Open to work',    valueClass:'fact-value--green' },
  { Icon: Laptop,       label:'Work type',     value:'Remote / Hybrid', valueClass:'' },
  { Icon: Hourglass,          label:'Response time', value:'Within 24h',      valueClass:'' },
];

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ msg:'', type:'' });

  const handleSubmit = async e => {
    e.preventDefault();
    const inputs = formRef.current.querySelectorAll('[required]');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) { inp.style.borderColor = '#ef4444'; valid = false; }
      else inp.style.borderColor = '';
    });
    if (!valid) { setFeedback({ msg:'Please fill in all required fields.', type:'error' }); return; }

    setLoading(true);
    setFeedback({ msg:'', type:'' });

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, { publicKey: EMAILJS_PUBLIC_KEY });
      setFeedback({ msg:"✓ Message sent! I'll get back to you within 24 hours.", type:'success' });
      formRef.current.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setFeedback({ msg:'✕ Failed to send. Please email me directly at vinayakmaurya@example.com', type:'error' });
    } finally {
      setLoading(false);
    }
  };

  const clearBorder = e => { e.target.style.borderColor = ''; };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-bg-decor"/>
      <div className="contact-inner">

        {/* Left */}
        <div className="contact-left">
          <span className="contact-eyebrow">Let's Talk</span>
          <h2 className="contact-title">Open to opportunities<br/>and collaborations.</h2>
          <p className="contact-desc">
            Whether you have a project, a role, or just an interesting idea — drop a message and I'll get back within 24 hours.
          </p>

          <div className="contact-facts-card">
            <p className="facts-card-label">Quick Facts</p>
            <div className="contact-facts">
              {FACTS.map(({ Icon, label, value, valueClass }) => (
                <div key={label} className="contact-fact">
                  <div className="fact-left">
                    <span className="fact-icon-wrap"><Icon size={15} strokeWidth={2} /></span>
                    <span className="fact-label">{label}</span>
                  </div>
                  <span className={`fact-value${valueClass ? ' '+valueClass : ''}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-right">
          <div className="contact-form-card">
            <div className="form-card-header">
              <h3 className="form-card-title">Send a message</h3>
              <p className="form-card-sub">I read every message personally.</p>
            </div>

            <form className="contact-form" id="contactForm" noValidate ref={formRef} onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cf-name" className="form-label">Name</label>
                  <input type="text" id="cf-name" name="name" className="form-input" placeholder="Vinayak Maurya" required onInput={clearBorder}/>
                </div>
                <div className="form-group">
                  <label htmlFor="cf-email" className="form-label">Email</label>
                  <input type="email" id="cf-email" name="email" className="form-input" placeholder="vinayak@example.com" required onInput={clearBorder}/>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cf-subject" className="form-label">Subject</label>
                <input type="text" id="cf-subject" name="subject" className="form-input" placeholder="Project collaboration / Job opportunity..." required onInput={clearBorder}/>
              </div>

              <div className="form-group">
                <label htmlFor="cf-message" className="form-label">Message</label>
                <textarea id="cf-message" name="message" className="form-input form-textarea" placeholder="Tell me about your project or opportunity..." rows="5" required onInput={clearBorder}/>
              </div>

              <button type="submit" className={`form-submit${loading?' is-loading':''}`} id="formSubmitBtn" disabled={loading}>
                <span className="submit-label">Send Message →</span>
                <span className="submit-loader" aria-hidden="true"/>
              </button>

              {feedback.msg && (
                <div className={`form-feedback ${feedback.type}`} aria-live="polite">{feedback.msg}</div>
              )}
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
