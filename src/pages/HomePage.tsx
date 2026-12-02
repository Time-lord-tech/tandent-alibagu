import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import FAQ from '../components/FAQ';
import Navbar from '../components/sections/Navbar';
import Hero from '../components/sections/Hero';
import AboutAndStats from '../components/sections/AboutAndStats';
import StickyServices from '../components/sections/StickyServices';
import TimelineAndReviews from '../components/sections/TimelineAndReviews';
import TeamSection from '../components/sections/TeamSection';
import ContactAndCta from '../components/sections/ContactAndCta';
import Footer from '../components/sections/Footer';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <AboutAndStats />
        <StickyServices />
        <TimelineAndReviews />
        <TeamSection />
        <FAQ />
        <ContactAndCta />
      </main>
      <Footer />
    </motion.div>
  );
}
