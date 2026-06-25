import Hero from './components/Hero';
import SignatureCollections from './sections/SignatureCollections';
import BrandStory from './sections/BrandStory';
import FeaturedGallery from './sections/FeaturedGallery';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';

export default function Home() {
  return (
    <div style={{
     
      background: 'linear-gradient(180deg, #1A0B11 0%, #2D0B16 40%, #120509 100%)',
      minHeight: '100vh',
      paddingBottom: '4rem',
      overflowX: 'hidden',
      color: '#FFFDF9' 
    }}>
      <Hero />
      <SignatureCollections />
      <BrandStory />
      <FeaturedGallery />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}