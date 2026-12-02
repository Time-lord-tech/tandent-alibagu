import { CTA_BOOK, CTA_CALL, CTA_MAP } from '../../data/clinicData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>TanDent Dental Clinic</h3>
            <p>
              Gentle, judgment-free dental care in the heart of Ilagan City. With branches in Alibagu and Marana, serving Isabela families.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#timeline">First Visit Guide</a></li>
              <li><a href="#testimonials">Patient Stories</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Find Us</h4>
            <ul>
              <li>
                <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--sage-light)', fontWeight: 700 }}>
                  Book Appointment Online
                </a>
              </li>
              <li>
                <a href={CTA_MAP} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold-light)', fontWeight: 700 }}>
                  Open in Google Maps
                </a>
              </li>
              <li>
                <a href={CTA_CALL}>0975 447 7609 (Call/SMS)</a>
              </li>
              <li>
                <span>Mon–Sat: 9AM–6PM, Sun: 1PM–6PM</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} TanDent Dental Clinic. All rights reserved.</span>
          <span>Ilagan City, Isabela, Philippines</span>
        </div>
      </div>
    </footer>
  );
}
