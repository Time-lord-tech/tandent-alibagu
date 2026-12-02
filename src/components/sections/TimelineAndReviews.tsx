import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { patientReviews, timelineSteps } from '../../data/clinicData';

export default function TimelineAndReviews() {
  const [beamWidth, setBeamWidth] = useState(0);
  const [litCount, setLitCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;
    let currentStep = 0;
    const interval = window.setInterval(() => {
      if (currentStep >= timelineSteps.length) {
        window.clearInterval(interval);
        return;
      }
      currentStep++;
      setLitCount(currentStep);
      setBeamWidth((currentStep / timelineSteps.length) * 100);
    }, 650);
    return () => window.clearInterval(interval);
  }, [hasStarted]);

  return (
    <>
      <section id="timeline" className="timeline">
        <motion.div
          className="timeline-inner"
          onViewportEnter={() => setHasStarted(true)}
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-label" style={{ color: 'var(--sage)' }}>
              <span className="section-label-line" style={{ background: 'var(--sage)' }} />
              Your First Visit
            </span>
            <h2 className="section-title" style={{ color: 'var(--charcoal)' }}>
              What to expect — no surprises.
            </h2>
            <p
              style={{
                color: 'var(--charcoal-soft)',
                opacity: 0.78,
                maxWidth: 500,
                lineHeight: 1.8,
                marginBottom: 'var(--space-xl)',
                fontSize: '1.0625rem',
              }}
            >
              We designed our first visit around your comfort. Here&apos;s exactly what happens — step by step.
            </p>
          </motion.div>

          <div className="timeline-steps">
            <div className="timeline-beam" style={{ width: `calc(${beamWidth}% - 8rem)` }} />
            {timelineSteps.map((step, i) => (
              <motion.div
                key={step.num}
                className="timeline-step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className={`timeline-step-num ${i < litCount ? 'lit' : ''}`}>{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="testimonials" className="testimonials">
        <div className="testimonials-inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}
          >
            <span
              className="section-label"
              style={{ color: 'var(--sage)', justifyContent: 'center' }}
            >
              <span className="section-label-line" style={{ background: 'var(--sage)' }} />
              Patient Stories
              <span className="section-label-line" style={{ background: 'var(--sage)' }} />
            </span>
            <h2 className="section-title" style={{ color: 'var(--charcoal)', margin: '0 auto', textAlign: 'center' }}>
              Patients who were scared, tell it best.
            </h2>
          </motion.div>

          <div className="testimonials-grid">
            {patientReviews.map((r, i) => (
              <motion.article
                key={r.name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
              >
                <span className="testimonial-badge">{r.badge}</span>
                <div className="testimonial-stars" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={14} fill="#C9A96E" aria-hidden="true" />
                  ))}
                </div>
                <p className="testimonial-text">&ldquo;{r.text}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {r.name.charAt(0)}
                  </div>
                  <div className="testimonial-author-info">
                    <h5>{r.name}</h5>
                    <span>Verified Patient</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
