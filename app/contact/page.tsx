export default function ContactPage() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #11070d 0%, #1f0d18 40%, #11070d 100%)',
      color: '#FFFDF9',
      padding: '4rem 1.5rem'
    }}>
      <section style={{ maxWidth: '980px', margin: '0 auto', padding: '4rem 0' }}>
        <span style={{
          display: 'inline-block',
          color: '#F3A847',
          textTransform: 'uppercase',
          letterSpacing: '0.35em',
          fontSize: '0.85rem',
          fontWeight: '700',
          marginBottom: '1.5rem'
        }}>
          Private Concierge
        </span>

        <h1 style={{ fontSize: '3.4rem', lineHeight: '1.05', maxWidth: '720px', marginBottom: '1.5rem' }}>
          Secure your appointment with our luxury couture desk.
        </h1>

        <p style={{ color: 'rgba(255, 253, 249, 0.78)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '2.5rem', fontWeight: '300', maxWidth: '720px' }}>
          Whether you seek a bespoke bridal trunk, a custom evening ensemble, or a private atelier experience, Divani’s global concierge is ready to curate every detail with care, discretion, and unsurpassed craftsmanship.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: 'rgba(255, 253, 249, 0.03)',
            border: '1px solid rgba(243, 168, 71, 0.12)',
            borderRadius: '24px',
            padding: '2rem'
          }}>
            <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Email Concierge
            </h2>
            <p style={{ color: 'rgba(255, 253, 249, 0.78)', lineHeight: '1.8' }}>
              Send your bespoke request to <a href="mailto:concierge@divani.com" style={{ color: '#F3A847' }}>concierge@divani.com</a> for tailored fabric previews, private fittings, and showhome bookings.
            </p>
          </div>

          <div style={{
            background: 'rgba(255, 253, 249, 0.03)',
            border: '1px solid rgba(243, 168, 71, 0.12)',
            borderRadius: '24px',
            padding: '2rem'
          }}>
            <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Global Service
            </h2>
            <p style={{ color: 'rgba(255, 253, 249, 0.78)', lineHeight: '1.8' }}>
              Insured global delivery and premium packaging ensure your luxury textiles arrive in perfect condition, whether you are in Mumbai, London, Dubai, or beyond.
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 253, 249, 0.03)',
          border: '1px solid rgba(243, 168, 71, 0.12)',
          borderRadius: '24px',
          padding: '2rem'
        }}>
          <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Private Booking
          </h2>
          <p style={{ color: 'rgba(255, 253, 249, 0.78)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
            Reserve a curated appointment for a private viewing, appointment, or luxury trunk delivery.
          </p>
          <a href="mailto:concierge@divani.com" style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem 2rem',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            fontWeight: '700',
            borderRadius: '999px',
            background: 'linear-gradient(120deg, #F3A847, #D4AF37)',
            color: '#120509'
          }}>
            Email Concierge
          </a>
        </div>
      </section>
    </main>
  );
}
