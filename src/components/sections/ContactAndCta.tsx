import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CTA_BOOK, CTA_CALL, CTA_FB, CTA_MAP } from '../../data/clinicData';

export default function ContactAndCta() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 600);
  };

  return (
    <>
      <div style={{ padding: '0 2rem 6rem', maxWidth: '1248px', margin: '0 auto' }}>
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Your smile deserves gentle care</h2>
          <p>
            Walk in with fear, walk out with a plan. No pressure, no judgment — just honest, affordable dentistry.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Online Now <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="btn-ghost"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '1rem 2rem',
                borderRadius: 'var(--radius-xl)',
              }}
            >
              Send an Inquiry
            </a>
          </div>
        </motion.div>
      </div>

      <section id="contact" className="contact">
        <div className="contact-inner">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label" style={{ color: 'var(--sage)' }}>
              <span className="section-label-line" style={{ background: 'var(--sage)' }} />
              Get In Touch
            </span>
            <h2 className="section-title" style={{ color: 'var(--charcoal)' }}>
              Ready for a judgment-free visit?
            </h2>
            <div className="contact-info-list">
              {[
                { icon: <MapPin size={18} />, label: 'Locations', value: 'Alibagu & Marana', link: CTA_MAP },
                { icon: <Phone size={18} />, label: 'Phone / SMS', value: '0975 447 7609', link: CTA_CALL },
                { icon: <MessageCircle size={18} />, label: 'Facebook', value: 'TanDent Dental Clinic', link: CTA_FB },
                { icon: <Clock size={18} />, label: 'Hours', value: 'Mon–Sat: 9AM–6PM, Sun: 1PM–6PM' },
              ].map((item) => (
                <div key={item.label} className="contact-info-item">
                  <div className="contact-info-icon">{item.icon}</div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-soft)' }}>
                      {item.label}
                    </span>
                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="contact-info-link"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <img
              src="/assets/about-2.png"
              alt="TanDent Dental Clinic reception lounge"
              width={800}
              height={500}
              loading="lazy"
              className="contact-image"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="contact-form-card">
              <h3>Send an Inquiry</h3>
              {status === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  style={{
                    padding: '2rem',
                    textAlign: 'center',
                    background: 'rgba(49, 125, 191, 0.08)',
                    borderRadius: '12px',
                  }}
                >
                  <h4 style={{ color: 'var(--sage-deep)', marginBottom: '0.5rem' }}>
                    Request Received!
                  </h4>
                  <p style={{ color: 'var(--charcoal-soft)' }}>
                    Thank you for reaching out. Our clinic coordinator will contact you shortly, or you can book your slot online immediately.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    style={{
                      marginTop: '1.5rem',
                      background: 'var(--charcoal)',
                      color: '#fff',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 600,
                      minHeight: '44px',
                    }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="td-name">Full Name</label>
                    <input
                      id="td-name"
                      required
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      className="form-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="td-email">Email Address</label>
                    <input
                      id="td-email"
                      required
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      enterKeyHint="next"
                      className="form-input"
                      placeholder="Where should we send confirmation?"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="td-phone">Phone / FB Messenger</label>
                    <input
                      id="td-phone"
                      required
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      enterKeyHint="next"
                      className="form-input"
                      placeholder="09XX XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="td-message">Message</label>
                    <textarea
                      id="td-message"
                      className="form-input"
                      placeholder="Questions, concerns, or preferred branch (Alibagu / Marana)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="form-submit"
                    style={{ minHeight: '48px' }}
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
