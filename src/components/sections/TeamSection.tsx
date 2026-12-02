import { motion } from 'framer-motion';
import { clinicTeam } from '../../data/clinicData';

export default function TeamSection() {
  return (
    <section id="team" className="team">
      <div className="team-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}
        >
          <span
            className="section-label"
            style={{ color: 'var(--sage)', justifyContent: 'center' }}
          >
            <span className="section-label-line" style={{ background: 'var(--sage)' }} />
            Meet the Experts
            <span className="section-label-line" style={{ background: 'var(--sage)' }} />
          </span>
          <h2 className="section-title" style={{ margin: '0 auto' }}>
            Trusted Hands, Gentle Hearts
          </h2>
        </motion.div>
        <div className="team-grid">
          {clinicTeam.map((member, i) => (
            <motion.article
              key={member.name}
              className="team-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <div className="team-image">
                <img src={member.img} alt={member.name} width={600} height={700} loading="lazy" />
              </div>
              <div className="team-info">
                <h4>{member.name}</h4>
                <span className="team-role">{member.role}</span>
                <p className="team-bio">{member.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
