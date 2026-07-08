export default function BrandStory() {
  return (
    <section id="story" style={{
      padding: '6rem 1.5rem',
      marginBlock: '2rem',
      background: 'linear-gradient(135deg, rgba(243, 168, 71, 0.14), rgba(74, 16, 30, 0.08), rgba(18, 9, 18, 0.95))',
      borderRadius: '28px',
      border: '1px solid rgba(243, 168, 71, 0.18)',
      textAlign: 'center',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 40px 120px rgba(0, 0, 0, 0.25)'
    }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-30px',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(243, 168, 71, 0.15)',
          filter: 'blur(50px)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'rgba(143, 112, 67, 0.12)',
          filter: 'blur(40px)',
          zIndex: 0
        }} />
        <span style={{ color: '#F3A847', letterSpacing: '0.3em', fontSize: '0.8rem',  fontWeight: 'bold', position: 'relative', zIndex: 1 }}>
          — OUR TIMELESS LEGACY —
        </span>
        <h2 className="font-playfair" style={{ fontSize: '2.8rem', color: '#FFFDF9', marginTop: '1rem', marginBottom: '1.5rem', lineHeight: '1.3' }}>
          Where multigenerational craft meets cinematic elegance
        </h2>
        <p style={{ color: 'rgba(255, 253, 249, 0.75)', lineHeight: '1.8', fontSize: '1.05rem', fontWeight: '300' }}>
          Divani Fashion represents the absolute pinnacle of premium textiles. Every roll of silk, heavy velvet, and premium cotton passes through meticulous master-artisan inspections. We proudly blend traditional values with breathtaking royalty.
        </p>
      </div>
    </section>
  );
}