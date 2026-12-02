import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Menu, Phone, X } from 'lucide-react';
import { CTA_BOOK, CTA_CALL, CTA_MAP } from '../../data/clinicData';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'First Visit', href: '#timeline' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lightSections = document.querySelectorAll('#about, #timeline, #testimonials, #contact');
    const observer = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        setIsLight(anyVisible);
      },
      { rootMargin: '-64px 0px -60% 0px', threshold: 0 }
    );
    lightSections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    if (drawerRef.current && !drawerRef.current.open) {
      drawerRef.current.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
    setDrawerOpen(false);
  };

  const textColor = scrolled && isLight ? 'rgba(45,41,38,0.78)' : 'rgba(255,255,255,0.88)';
  const logoColor = scrolled && isLight ? '#1F2937' : '#ffffff';
  const glassClass = scrolled ? (isLight ? 'glass-light' : 'glass-dark') : '';

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className={`nav-inner ${glassClass}`}>
          <a href="/" className="nav-logo">
            <div className="nav-logo-icon" style={{ overflow: 'hidden', background: 'none' }}>
              <img
                src="/assets/logo-tandent.jpg"
                alt="TanDent Logo"
                width={44}
                height={44}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="nav-logo-text">
              <span style={{ color: logoColor }}>TanDent</span>
              <span style={{ color: textColor }}>Dental Clinic</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navLinks.map((l) => (
              <motion.a
                key={l.href}
                href={l.href}
                style={{ color: textColor }}
                whileHover={{ scale: 1.08, color: '#5CA4A6' }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                {l.label}
              </motion.a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={CTA_MAP} target="_blank" rel="noopener noreferrer" className="nav-map-btn">
              <MapPin size={14} /> View Map
            </a>
            <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" className="nav-cta">
              <Phone size={14} /> Book Appointment
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={openDrawer}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="td-mobile-drawer"
            style={{ color: logoColor }}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      <dialog
        id="td-mobile-drawer"
        ref={drawerRef}
        closedby="any"
        data-lenis-prevent
        aria-label="Mobile navigation"
        className="td-mobile-dialog"
        onCancel={closeDrawer}
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '100%', padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: '1rem' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#ffffff' }}>
              TanDent Clinic
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close menu"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'transparent',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile directory" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '2rem 0' }}>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeDrawer}
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href={CTA_BOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
              onClick={closeDrawer}
              style={{ justifyContent: 'center', minHeight: '48px' }}
            >
              <Calendar size={16} /> Book Online Now
            </a>
            <a
              href={CTA_CALL}
              onClick={closeDrawer}
              style={{
                color: 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                textAlign: 'center',
                padding: '0.75rem',
                fontWeight: 600,
              }}
            >
              Call / SMS: 0975 447 7609
            </a>
          </div>
        </div>
      </dialog>

      <nav className="td-handheld-dock" aria-label="Handheld quick clinic actions">
        <a href={CTA_CALL} className="td-dock-item">
          <Phone size={14} /> Call
        </a>
        <a href={CTA_MAP} target="_blank" rel="noopener noreferrer" className="td-dock-item">
          <MapPin size={14} /> Map
        </a>
        <a href={CTA_BOOK} target="_blank" rel="noopener noreferrer" className="td-dock-item td-dock-item--cta">
          <Calendar size={14} /> Book
        </a>
      </nav>
    </>
  );
}
