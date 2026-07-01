import { useRef, useState } from 'react';
import { submitConsultation } from '../services/api';

function MagneticButton({ children, onClick }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    const span = el.querySelector('span');
    if (span) span.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate(0, 0)';
    const span = el.querySelector('span');
    if (span) span.style.transform = 'translate(0, 0)';
  };

  return (
    <button
      className="magnetic-btn"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ transition: 'transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.4s ease, border-color 0.4s ease' }}
    >
      <span>{children}</span>
    </button>
  );
}

export default function CTA() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitConsultation(form);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="cta" id="contact">
      <div className="cta-content">
        <div className="cta-eyebrow reveal">Begin a conversation</div>
        <h2 className="cta-title reveal reveal-d1">
          Every good room starts with a <em>question</em>.
        </h2>

        {!showForm && status !== 'sent' && (
          <div className="reveal reveal-d2">
            <MagneticButton onClick={() => setShowForm(true)}>
              Book a Consultation
            </MagneticButton>
          </div>
        )}

        {showForm && status !== 'sent' && (
          <form className="cta-form reveal reveal-d2" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              placeholder="Tell us about your space..."
              rows={4}
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="magnetic-btn" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Sending…' : 'Send Message'}</span>
            </button>
            {status === 'error' && (
              <p className="cta-error">Something went wrong. Please try again.</p>
            )}
          </form>
        )}

        {status === 'sent' && (
          <p className="cta-success reveal">
            Thank you. We'll be in touch within 48 hours.
          </p>
        )}
      </div>
    </section>
  );
}
