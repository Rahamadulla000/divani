import Link from 'next/link';

const collections = [
  {
    title: 'Imperial Silk Reverie',
    description: 'Handwoven Kanchipuram silk sarees with gold zari panels and deep jewel-tone drape.',
    accent: '#8B3F5D'
  },
  {
    title: 'Nocturne Velvet Velvet',
    description: 'Monochrome couture sets in heavyweight velvet, trimmed with tone-on-tone hand embroidery.',
    accent: '#22364B'
  },
  {
    title: 'Banarasi Sunrise',
    description: 'Soft Banarasi fabrics in ivory and sunrise blush, finished with classic architectural brocade.',
    accent: '#C27F2C'
  },
  {
    title: 'Celestial Bridal Story',
    description: 'Bespoke bridal lehenga narratives designed for heritage celebrations and modern portraits.',
    accent: '#6B4C28'
  }
];

export default function CollectionsPage() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #120509 0%, #1C0B11 45%, #100609 100%)',
      color: '#FFFDF9',
      padding: '4rem 1.5rem'
    }}>
      <section style={{ maxWidth: '1120px', margin: '0 auto', paddingBottom: '3rem' }}>
        <span style={{
          display: 'inline-block',
          color: '#F3A847',
          textTransform: 'uppercase',
          letterSpacing: '0.35em',
          fontSize: '0.85rem',
          fontWeight: '700',
          marginBottom: '1.5rem'
        }}>
          Curated Masterpieces
        </span>

        <h1 style={{ fontSize: '3.6rem', lineHeight: '1.05', marginBottom: '1.5rem', maxWidth: '780px' }}>
          Collections that feel like scenes from a timeless, cinematic wardrobe.
        </h1>

        <p style={{ color: 'rgba(255, 253, 249, 0.82)', fontSize: '1.05rem', lineHeight: '1.8', maxWidth: '760px', marginBottom: '2.5rem', fontWeight: '300' }}>
          Explore Divani’s most coveted collections, each crafted to embody luxe texture, narrative depth, and heritage-led detail. These pieces are designed for those who seek the extraordinary in every stitch.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {collections.map((item) => (
            <article key={item.title} style={{
              background: 'rgba(255, 253, 249, 0.03)',
              border: `1px solid ${item.accent}22`,
              borderRadius: '24px',
              padding: '2rem',
              minHeight: '210px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <h2 style={{ color: item.accent, fontSize: '1.2rem', marginBottom: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {item.title}
                </h2>
                <p style={{ color: 'rgba(255, 253, 249, 0.78)', lineHeight: '1.8', fontWeight: '300' }}>
                  {item.description}
                </p>
              </div>
              <div style={{ color: '#F3A847', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: '700' }}>
                Discover More →
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: '1120px', margin: '0 auto', paddingBottom: '4rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <div style={{ color: 'rgba(255, 253, 249, 0.86)', lineHeight: '1.85' }}>
            <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
              Visual narratives for the discerning collector.
            </h2>
            <p style={{ marginBottom: '1rem', fontWeight: '300' }}>
              Every ensemble is photographed as a story, with light, texture, and drape captured to reflect a true luxury experience. Expect rich tonal contrast, soft movement, and handcrafted detail in every frame.
            </p>
            <p style={{ fontWeight: '300' }}>
              When you choose Divani, you receive more than a garment. You receive an invitation to a rare wardrobe world shaped by sustainable artistry and bespoke presentation.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{
              minHeight: '260px',
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundImage: 'url(https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=900&auto=format&fit=crop)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              boxShadow: '0 25px 60px rgba(0,0,0,0.45)'
            }} />
            <div style={{
              minHeight: '180px',
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundImage: 'url(https://images.unsplash.com/photo-1631857455684-a54a2f03665f?q=80&w=900&auto=format&fit=crop)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              boxShadow: '0 25px 60px rgba(0,0,0,0.45)'
            }} />
          </div>
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link href="/contact" style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem 2rem',
            borderRadius: '999px',
            background: 'rgba(243, 168, 71, 0.12)',
            color: '#F3A847',
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            fontWeight: '700',
            border: '1px solid rgba(243, 168, 71, 0.3)'
          }}>
            Reserve a Private Preview
          </Link>
        </div>
      </section>
    </main>
  );
}
