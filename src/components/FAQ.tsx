import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'Where is TanDent Dental Clinic located in Ilagan City?',
    a: "We have two convenient branches in Ilagan City, Isabela! You can find us at A5, Triton Mall in Alibagu, and we also serve patients in Marana Talipapa. If you are searching for a 'trusted dentist near me' in Isabela, our clinic is highly accessible with ample parking.",
  },
  {
    q: 'Do you handle dental emergencies or severe toothaches?',
    a: "Yes, absolutely. We are a top choice for emergency dental care in Ilagan City. If you have a severe toothache, a broken tooth, or swelling, contact us immediately. We purposely reserve daily appointment slots for urgent tooth extractions and rapid pain relief so you don't have to wait.",
  },
  {
    q: 'I am terrified of the dentist. Will the treatment hurt?',
    a: "We specialize in comfort-first, anxiety-free dentistry. We use a strict 'Pause Anytime' protocol — if you raise your hand, we stop immediately. Combined with our gentle ultrasonic tools and modern numbing techniques, most of our patients are surprised by how painless their visit is.",
  },
  {
    q: 'How much do braces or orthodontic treatments cost?',
    a: 'We believe in 100% transparent pricing with zero hidden fees. The exact cost of braces depends on your specific alignment needs, but we offer flexible, affordable installment plans for families in Ilagan City. Book a free consultation and we will give you a clear quote before you commit to anything.',
  },
  {
    q: 'Do you offer professional teeth whitening and veneers?',
    a: 'Yes! Our smile restoration services are designed to look natural, not fake. We offer professional teeth whitening, cosmetic bonding, and premium composite veneers. We tailor the shade to your natural teeth and skin tone for a beautiful, authentic smile.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="faq-section">
      <div className="faq-inner">
        <div className="faq-header">
          <span
            className="section-label"
            style={{ color: 'var(--sage)', justifyContent: 'center' }}
          >
            <span className="section-label-line" style={{ background: 'var(--sage)' }} />
            Common Questions
            <span className="section-label-line" style={{ background: 'var(--sage)' }} />
          </span>
          <h2 className="section-title" style={{ textAlign: 'center', margin: '0 auto' }}>
            Everything you need to know.
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <details
              key={faq.q}
              name="tandent-faq"
              open={idx === 0}
              className="faq-item td-native-faq"
            >
              <summary className="faq-question">
                <h3>{faq.q}</h3>
                <span className="faq-icon td-faq-plus" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </summary>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
