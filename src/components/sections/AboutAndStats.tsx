import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Years experience' },
  { value: '5,000+', label: 'Smiles restored' },
  { value: '4.9 / 5', label: 'Patient rating' },
  { value: '₱800', label: 'Starting price' },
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
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <span className="stat-value" style={{ fontVariantNumeric: 'tabular-nums' }}>{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-inner">
          <motion.div
            className="about-images"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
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
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            <h2 className="section-title" style={{ color: 'var(--charcoal)' }}>
              A gentle practice built on trust, not fear.
            </h2>
            <p>
              TanDent Dental Clinic has served Ilagan families since 2018 across our Alibagu and Marana branches, creating a calm and approachable clinic environment.
            </p>
            <p>
              We believe dental care should never feel clinical or rushed. Our team takes time to explain every option, listen carefully, and make sure you feel safe before any procedure begins.
            </p>
            <div className="about-features">
              {[
                { icon: <MapPin size={18} />, label: 'Alibagu & Marana branches' },
                { icon: <Phone size={18} />, label: '0975 447 7609' },
                { icon: <CheckCircle2 size={18} />, label: 'Modern ultrasonic tools' },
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
