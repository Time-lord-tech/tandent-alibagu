import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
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
            alt="TanDent Dental Clinic — warm, modern clinic interior"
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
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="hero-label">
              <span className="hero-label-line" />
              A5, Triton Mall, Alibagu &amp; Marana Talipapa
            </span>
            <h1>
              Scared of the<br />
              dentist?<br />
              <em className="text-shimmer">So were they.</em>
            </h1>
            <p className="hero-subtitle">
              We built our practice around one idea: dental care should never feel scary. Transparent pricing, gentle hands, and zero judgment — always.
            </p>
            <div className="hero-actions">
              <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Schedule a Visit <ArrowRight size={16} />
              </a>
              <a href="#timeline" className="btn-ghost">
                See What to Expect <ChevronDown size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-cue"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="scroll-cue-line" />
        </motion.div>
      </section>

      <motion.div
        className="hero-cta-strip"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      >
        <span className="hero-cta-strip-label">Contact us directly:</span>
        <a
          href={CTA_BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-cta-pill hero-cta-pill--call"
          style={{ background: 'var(--sage)', color: 'white', borderColor: 'var(--sage)' }}
        >
          <Calendar size={15} /> Book Online
        </a>
        <a href={CTA_CALL} className="hero-cta-pill hero-cta-pill--call">
          <Phone size={15} /> Call Now: 0975 447 7609
        </a>
        <a href={CTA_FB} target="_blank" rel="noopener noreferrer" className="hero-cta-pill hero-cta-pill--fb">
          <MessageCircle size={15} /> Chat on Facebook
        </a>
        <a href={CTA_MAP} target="_blank" rel="noopener noreferrer" className="hero-cta-pill hero-cta-pill--map">
          <MapPin size={15} /> View Map
        </a>
      </motion.div>
    </>
  );
}
