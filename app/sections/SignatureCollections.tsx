'use client';

import { useState } from 'react';

const collections = [
  { 
    id: 1, 
    name: 'The Heritage Silk Saree', 
    desc: 'Pure handloom Kanchipuram zari silk sarees in radiant emerald and gold tones woven for royalty.',
    bg: 'linear-gradient(135deg, rgba(11, 79, 67, 0.93), rgba(5, 34, 29, 0.97))',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    name: 'Royal Designer Chudi', 
    desc: 'Heavyweight velvet and premium anarkali suits featuring intricate traditional embroidery.',
    bg: 'linear-gradient(135deg, rgba(74, 14, 23, 0.93), rgba(37, 7, 11, 0.97))',
    image: 'https://images.unsplash.com/photo-1631857455684-a54a2f03665f?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 3, 
    name: 'Bespoke Bridal Fabrics', 
    desc: 'Breathable, organically processed Banarasi threads and rich boutique materials.',
    bg: 'linear-gradient(135deg, rgba(31, 26, 58, 0.93), rgba(13, 11, 24, 0.97))',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Twilight Brocade',
    desc: 'Satin finishes and ornate brocades in midnight plum and sunset bronze palettes.',
    bg: 'linear-gradient(135deg, rgba(61, 23, 45, 0.92), rgba(24, 11, 18, 0.98))',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop'
  }
];

export default function SignatureCollections() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="collections" style={{ paddingBlock: '6rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="font-playfair" style={{ fontSize: '3rem', color: '#1A1A1A', marginBottom: '0.5rem' }}>
          Signature Collections
        </h2>
        <p style={{ color: '#801336', fontSize: '1rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: '600' }}>
          Curated Masterpieces of Fine Indian Couture
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem', 
        justifyContent: 'center',
        paddingInline: '1rem' 
      }}>
        {collections.map((item) => {
          const isHovered = hoveredId === item.id;

          return (
            <div 
              key={item.id} 
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ 
                position: 'relative',
                background: item.bg, 
                padding: '2.5rem', 
                borderRadius: '16px',
                width: '340px',
                height: '420px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: isHovered ? '1px solid #F3A847' : '1px solid rgba(255,255,255,0.1)',
                overflow: 'hidden',
                transform: isHovered ? 'translateY(-10px) scale(1.02)' : 'translateY(0px) scale(1)',
                boxShadow: isHovered ? '0 25px 50px rgba(128, 19, 54, 0.3)' : '0 15px 35px rgba(0,0,0,0.3)',
                transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                cursor: 'pointer'
              }}
            >
              
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: isHovered ? '0.35' : '0.22', 
                mixBlendMode: 'overlay',
                transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.6s ease',
                pointerEvents: 'none'
              }} />

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ 
                  width: isHovered ? '80px' : '45px', 
                  height: '2px', 
                  backgroundColor: '#F3A847', 
                  marginBottom: '2rem',
                  transition: 'width 0.4s ease'
                }} />
                
                <h3 className="font-playfair" style={{ color: '#FFFDF9', fontSize: '1.8rem', marginBottom: '1.2rem', letterSpacing: '0.05em' }}>
                  {item.name}
                </h3>
                <p style={{ color: 'rgba(255, 253, 249, 0.85)', fontSize: '0.95rem', lineHeight: '1.7', fontWeight: '300' }}>
                  {item.desc}
                </p>
              </div>

              <div style={{ 
                position: 'relative', 
                zIndex: 2,
                color: '#F3A847', 
                fontSize: '0.85rem', 
                fontWeight: '600', 
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                View Collection 
                <span style={{ 
                  transform: isHovered ? 'translateX(6px)' : 'translateX(0px)',
                  transition: 'transform 0.3s ease'
                }}>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}