import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { clinicServices, marqueeWords } from '../../data/clinicData';

export default function StickyServices() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      const idx = Math.min(clinicServices.length - 1, Math.floor(v * clinicServices.length));
      setActiveIndex(idx);
    });
    return unsub;
  }, [scrollYProgress]);

  const doubled = [...marqueeWords, ...marqueeWords];
  const current = clinicServices[activeIndex];

  return (
    <>
      <section id="services" className="services-sticky">
        <div className="services-header">
          <span className="section-label" style={{ color: 'var(--gold)' }}>
            <span className="section-label-line" style={{ background: 'var(--gold)' }} />
            Our Services
          </span>
          <h2 className="section-title" style={{ color: 'var(--white)', maxWidth: '550px' }}>
            Every reason to take care of your smile.
          </h2>
        </div>

        <div
          ref={containerRef}
          className="services-container"
          style={{ height: `${clinicServices.length * 100}vh` }}
        >
          <div className="services-stick">
            <div className="services-text-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                >
                  <span className="service-subtitle">{current.subtitle}</span>
                  <h3 className="service-title">{current.title}</h3>
                  <p className="service-desc">{current.desc}</p>
                  <div className="service-price-tag">
                    <span className="service-price-dot" />
                    {current.price}
                  </div>

                  <motion.button
                    type="button"
                    className="service-learn-more-btn"
                    onClick={() => navigate(`/services/${current.slug}`)}
                    whileHover={{ scale: 1.03, x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    Learn More <ArrowRight size={16} />
                  </motion.button>

                  <div className="services-progress">
                    {clinicServices.map((svc, i) => (
                      <div
                        key={svc.slug}
                        className={`services-progress-dot ${i === activeIndex ? 'active' : 'inactive'}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="services-image-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <img src={current.img} alt={current.title} width={900} height={700} loading="lazy" />
                  <div className="services-image-gradient" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-section">
        <div className="marquee-track">
          {doubled.map((word, i) => (
            <span key={`${word}-${i}`} className="marquee-item">
              <Star size={12} fill="white" aria-hidden="true" />
              {word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
