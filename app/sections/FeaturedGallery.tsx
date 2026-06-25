export default function FeaturedGallery() {
  return (
    <section style={{ paddingBlock: '5rem' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span style={{ color: '#F3A847', fontWeight: '700', letterSpacing: '0.2em', fontSize: '0.85rem', textTransform: 'uppercase' }}>
            Tactile Artistry
          </span>
          <h2 className="font-playfair" style={{ fontSize: '3rem', color: '#FFFDF9', lineHeight: '1.2' }}>
            Woven to perfection, down to the last micron.
          </h2>
          <p style={{ color: 'rgba(255, 253, 249, 0.7)', fontSize: '1rem', lineHeight: '1.7', fontWeight: '300' }}>
            Our specialized cinematic capture unit documents the visual fall, rich weight, and dynamic sheen of each luxury outfit under natural lighting, ensuring your online viewing mirrors true-to-life opulence.
          </p>
        </div>
        
        {/* Premium Women Fabric Display Image Container */}
        <div style={{
          aspectRatio: '4/5',
          maxHeight: '550px',
          borderRadius: '24px',
          border: '1px solid rgba(243, 168, 71, 0.2)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <img 
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop" 
            alt="Premium Women Luxury Silk Couture"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Subtle Color Overlay Layer */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(26, 8, 23, 0.85) 0%, rgba(0,0,0,0) 40%)'
          }} />
        </div>
      </div>
    </section>
  );
}