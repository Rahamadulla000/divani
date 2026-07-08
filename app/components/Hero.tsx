export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(255, 253, 249, 0.05)',
      textAlign: 'center',
      padding: '2rem'
    }}>
      {/* Background Premium Image with Rich Colorful Gradient Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `linear-gradient(135deg, rgba(45, 20, 44, 0.92) 0%, rgba(74, 14, 23, 0.88) 50%, rgba(11, 79, 67, 0.85) 100%), url('https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1200&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1
      }} />

      <div style={{
        position: 'absolute',
        top: '10%',
        left: '12%',
        width: '220px',
        height: '220px',
        borderRadius: '50%',
        background: 'rgba(128, 19, 54, 0.18)',
        filter: 'blur(80px)',
        zIndex: 1
      }} />

      <div style={{
        position: 'absolute',
        bottom: '12%',
        right: '12%',
        width: '220px',
        height: '220px',
        borderRadius: '50%',
        background: 'rgba(11, 79, 67, 0.16)',
        filter: 'blur(90px)',
        zIndex: 1
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '850px', margin: '0 auto' }}>
        <span style={{
          color: '#F3A847',
          textTransform: 'uppercase',
          letterSpacing: '0.4em',
          fontSize: '0.8rem',
          fontWeight: '700',
          marginBottom: '1.5rem',
          display: 'block'
        }}>
          Premium Textile Heritage
        </span>
        
        <h1 className="font-playfair" style={{
          fontSize: '4rem',
          fontWeight: 'bold',
          lineHeight: '1.2',
          marginBottom: '1.5rem',
          color: '#FFFDF9' // Bright Ivory
        }}>
          Woven Stories With <br />
          <span style={{
            background: 'linear-gradient(to right, #F3A847, #FFE0B2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontStyle: 'italic'
          }}>
            Cinematic Grandeur
          </span>
        </h1>
        
        <p style={{
          color: 'rgba(255, 253, 249, 0.85)',
          maxWidth: '650px',
          margin: '0 auto 2.5rem auto',
          fontSize: '1.2rem',
          lineHeight: '1.7',
          fontWeight: '300'
        }}>
          Experience the tactile luxury of heritage silks, royal velvets, and masterfully crafted fabrics designed for true connoisseurs.
        </p>
        
        <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <a href="/collections" style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #801336, #F3A847)',
            color: '#120509',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            fontSize: '0.8rem',
            padding: '1.2rem 2.8rem',
            textDecoration: 'none',
            borderRadius: '999px',
            boxShadow: '0 18px 36px rgba(243, 168, 71, 0.24)',
            transition: 'transform 0.3s ease'
          }}>
            Explore Collections
          </a>

          <span style={{
            color: 'rgba(255,255,255,0.68)',
            fontSize: '0.88rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase'
          }}>
            Bespoke pieces crafted for modern royalty
          </span>
        </div>
      </div>
    </section>
  );
}