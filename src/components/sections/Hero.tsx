import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CTA_BOOK, CTA_CALL, CTA_FB, CTA_MAP } from '../../data/clinicData';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <>
      <section ref={ref} className="hero">
        <motion.div className="hero-bg" style={{ y }}>
          <img
            src="/assets/recep.jpg"
            alt="TanDent Dental Clinic warm modern reception interior"
            width={1600}
            height={1066}
            fetchPriority="high"
            loading="eager"
          />
          <div className="hero-bg-overlay" />
          <div className="hero-bg-tint" />
        </motion.div>

        <motion.div className="hero-content" style={{ opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1>Scared of the dentist? So were they.</h1>
            <p className="hero-subtitle">
              Gentle, judgment-free dental care in Alibagu and Marana, Ilagan City, with transparent pricing and unhurried appointments.
            </p>
            <div className="hero-actions">
              <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Schedule a visit <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <div className="hero-cta-strip">
        <span className="hero-cta-strip-label">Alibagu &amp; Marana branches:</span>
        <a href={CTA_CALL} className="contact-info-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Phone size={15} /> 0975 447 7609
        </a>
        <a
          href={CTA_FB}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-info-link"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <MessageCircle size={15} /> Message on Facebook
        </a>
        <a
          href={CTA_MAP}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-info-link"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <MapPin size={15} /> View directions
        </a>
      </div>
    </>
  );
}
