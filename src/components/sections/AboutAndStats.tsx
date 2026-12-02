import { motion } from 'framer-motion';
import { MapPin, Phone, Sparkles } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '5,000+', label: 'Smiles Restored' },
  { value: '4.9★', label: 'Patient Rating' },
  { value: '₱800', label: 'Starting Price' },
];

export default function AboutAndStats() {
  return (
    <>
      <section className="stats">
        <div className="stats-inner">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-inner">
          <motion.div
            className="about-images"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <img
              src="/assets/chair.jpg"
              alt="Modern dental treatment room at TanDent Dental Clinic"
              width={800}
              height={600}
              loading="lazy"
            />
            <img
              src="/assets/cabinets.jpg"
              alt="Welcoming clinic reception and treatment space"
              width={800}
              height={600}
              loading="lazy"
            />
            <div className="about-badge">
              <span>Since 2018</span>
              <span>Ilagan City, Isabela</span>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          >
            <span className="section-label" style={{ color: 'var(--sage)' }}>
              <span className="section-label-line" style={{ background: 'var(--sage)' }} />
              Our Philosophy
            </span>
            <h2 className="section-title" style={{ color: 'var(--charcoal)' }}>
              A gentle practice built on trust, not fear.
            </h2>
            <p>
              TanDent Dental Clinic was founded to bring top-tier dental care to the heart of Ilagan. With branches in Alibagu and Marana, we&apos;ve built a modern, welcoming space for Isabela families.
            </p>
            <p>
              We believe dental care shouldn&apos;t feel clinical or cold. Our team takes extra time to explain, to listen, and to make sure you feel safe and informed before any procedure begins.
            </p>
            <div className="about-features">
              {[
                { icon: <MapPin size={18} />, label: 'Alibagu & Marana Branches' },
                { icon: <Phone size={18} />, label: '0975 447 7609' },
                { icon: <Sparkles size={18} />, label: 'Modern Ultrasonic Tools' },
              ].map((item) => (
                <div key={item.label} className="about-feature">
                  <div className="about-feature-icon">{item.icon}</div>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
