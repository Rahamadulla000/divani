import Link from 'next/link';

export default function AboutPage() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #120509 0%, #1f0f14 55%, #190a0f 100%)',
      color: '#FFFDF9',
      padding: '4rem 1.5rem'
    }}>
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 0' }}>
        <span style={{
          display: 'inline-block',
          color: '#F3A847',
          letterSpacing: '0.35em',
          fontSize: '0.85rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          marginBottom: '1.5rem'
        }}>
          The Divani Atelier
        </span>

        <h1 style={{
          fontSize: '3.6rem',
          lineHeight: '1.05',
          marginBottom: '1.5rem',
          maxWidth: '760px'
        }}>
          A world where ancient craftsmanship and cinematic luxury entwine.
        </h1>

        <p style={{
          color: 'rgba(255, 253, 249, 0.82)',
          fontSize: '1.1rem',
          lineHeight: '1.85',
          maxWidth: '760px',
          marginBottom: '2.5rem',
          fontWeight: '300'
        }}>
          Every Divani creation begins in the hands of a sovereign artisan. We source heritage fibers, rare silks, and bespoke handloom threads to compose garments that feel like heirlooms and look like cinematic masterpieces.
        </p>

        <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '920px' }}>
          <article style={{
            background: 'rgba(255, 253, 249, 0.03)',
            border: '1px solid rgba(243, 168, 71, 0.12)',
            borderRadius: '24px',
            padding: '2rem'
          }}>
            <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Couture Heritage
            </h2>
            <p style={{ lineHeight: '1.8', color: 'rgba(255, 253, 249, 0.78)' }}>
              Our atelier celebrates India’s richest textile traditions. Hand-embroidered zardozi, handwoven banarasi, and royal Kanchipuram silks are guided by generational expertise into modern runway-ready silhouettes.
            </p>
          </article>

          <article style={{
            background: 'rgba(255, 253, 249, 0.03)',
            border: '1px solid rgba(243, 168, 71, 0.12)',
            borderRadius: '24px',
            padding: '2rem'
          }}>
            <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Sensory Elegance
            </h2>
            <p style={{ lineHeight: '1.8', color: 'rgba(255, 253, 249, 0.78)' }}>
              From textures that whisper to palettes that glow, every collection is designed to be felt and remembered. We craft garments for those who seek quiet opulence, layered with fine detail and luminous drama.
            </p>
          </article>

          <article style={{
            background: 'rgba(255, 253, 249, 0.03)',
            border: '1px solid rgba(243, 168, 71, 0.12)',
            borderRadius: '24px',
            padding: '2rem'
          }}>
            <h2 style={{ color: '#F3A847', fontSize: '1rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Bespoke Concierge
            </h2>
            <p style={{ lineHeight: '1.8', color: 'rgba(255, 253, 249, 0.78)' }}>
              Our private concierge pairs you with dedicated design advisors for custom fittings, premium swatch kits, and insured global delivery. Every order is treated as a commissioned work of wearable art.
            </p>
          </article>
        </div>

        <div style={{ marginTop: '3rem' }}>
          <Link href="/contact" style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem 2rem',
            background: 'linear-gradient(120deg, #F3A847, #D4AF37)',
            color: '#120509',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            fontWeight: '700',
            borderRadius: '999px',
            boxShadow: '0 16px 40px rgba(243, 168, 71, 0.22)'
          }}>
            Visit the Concierge
          </Link>
        </div>
      </section>
    </main>
  );
}
