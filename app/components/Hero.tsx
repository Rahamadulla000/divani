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

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '850px', margin: '0 auto' }}>
        <span style={{
          color: '#F3A847', // Glowing Gold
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
        
        <div>
          <a href="#collections" style={{
            display: 'inline-block',
            background: 'linear-gradient(45deg, #801336, #F3A847)', // Burgundy to Gold Gradient
            color: '#FFFDF9',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            fontSize: '0.8rem',
            padding: '1.2rem 2.5rem',
            textDecoration: 'none',
            borderRadius: '4px',
            boxShadow: '0 4px 20px rgba(128, 19, 54, 0.4)',
            transition: 'all 0.3s'
          }}>
            Explore Collections
          </a>
        </div>
      </div>
    </section>
  );
}