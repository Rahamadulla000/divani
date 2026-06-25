export default function BrandStory() {
  return (
    <section id="story" style={{
      padding: '6rem 1.5rem',
      marginBlock: '2rem',
      background: 'rgba(255, 253, 249, 0.02)',
      borderRadius: '24px',
      border: '1px solid rgba(243, 168, 71, 0.1)',
      textAlign: 'center',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <span style={{ color: '#F3A847', letterSpacing: '0.3em', fontSize: '0.8rem', uppercase: 'true', fontWeight: 'bold' }}>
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