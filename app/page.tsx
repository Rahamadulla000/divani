import Hero from './components/Hero';
import SignatureCollections from './sections/SignatureCollections';
import BrandStory from './sections/BrandStory';
import FeaturedGallery from './sections/FeaturedGallery';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div style={{
      position: 'relative',
      backgroundImage: 'radial-gradient(circle at 12% 12%, rgba(243,168,71,0.18), transparent 16%), radial-gradient(circle at 87% 14%, rgba(143,112,67,0.12), transparent 16%), radial-gradient(circle at 50% 86%, rgba(133, 72, 141, 0.1), transparent 24%), linear-gradient(180deg, #0d070f 0%, #120c14 34%, #09050c 100%)',
      minHeight: '100vh',
      paddingBottom: '4rem',
      overflowX: 'hidden',
      color: '#FFFDF9'
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(0,0,0,0.55))',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        top: '16%',
        right: '-8%',
        width: '420px',
        height: '420px',
        borderRadius: '50%',
        background: 'rgba(255, 199, 79, 0.14)',
        filter: 'blur(120px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-6%',
        width: '320px',
        height: '320px',
        borderRadius: '50%',
        background: 'rgba(112, 57, 112, 0.16)',
        filter: 'blur(100px)',
        pointerEvents: 'none'
      }} />
      <Navbar/>
      <Hero />
      <SignatureCollections />
      <BrandStory />
      <FeaturedGallery />
      <ExperienceSection />
      <ContactSection />
      
    </div>
  );
}