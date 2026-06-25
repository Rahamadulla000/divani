'use client';

import { useState } from 'react';

export default function ExperienceSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const experiences = [
    { 
      title: 'PREMIUM CONSULTATION', 
      desc: 'One-on-one custom draping and styling with specialized silk saree experts.', 
      // Royal Kanchipuram Silk Saree
      img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=500&auto=format&fit=crop', 
      accent: '#0B4F43' 
    },
    { 
      title: 'GLOBAL INSURED DELIVERY', 
      desc: 'Secure worldwide premium distribution prioritizing your bridal lehengas and heavy chudis.', 
      // Designer Lehenga / Grand Bridal Chudi Wear
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500&auto=format&fit=crop', 
      accent: '#801336' 
    },
    { 
      title: 'CUSTOM SWATCH KITS', 
      desc: 'Touch and feel premium zari embroidery and fabric textures directly at your home.', 
      // Close-up of Intricate Zari & Heavy Embroidery work
      img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=500&auto=format&fit=crop', 
      accent: '#1F1A3A' 
    },
    { 
      title: 'BESPOKE ARTISTRY', 
      desc: 'Custom specific hand-woven details personalized precisely for your royal silhouette.', 
      // Premium Designer Traditional Dress Silhouette
      img: 'https://images.unsplash.com/photo-1631857455684-a54a2f03665f?q=80&w=500&auto=format&fit=crop', 
      accent: '#D4AF37' 
    }
  ];

  return (
    <section id="experience" style={{ 
      paddingBlock: '6rem', 
      textAlign: 'center',
      background: 'transparent', // புதிய 'Dare' தீமுடன் கச்சிதமாகப் பொருந்தும்
      paddingInline: '1rem'
    }}>
      <div style={{ marginBottom: '4rem' }}>
        <h2 className="font-playfair" style={{ fontSize: '3rem', color: '#FFFDF9', marginBottom: '0.8rem', fontWeight: '500' }}>
          The Virtual Showroom Experience
        </h2>
        <div style={{ width: '60px', height: '2px', backgroundColor: '#F3A847', margin: '0 auto 1.2rem' }} />
        <p style={{ color: 'rgba(255, 253, 249, 0.6)', fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Immerse Yourself in Elite Indian Couture
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {experiences.map((exp, idx) => {
          const isHovered = hoveredIdx === idx;

          return (
            <div 
              key={idx} 
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                position: 'relative',
                padding: '3rem 2rem 2.5rem 2rem',
                background: '#140E11', // `image_24c37e.jpg`-ல் உள்ள அதே ராயல் டார்க் பேஸ்
                border: isHovered ? '1px solid #F3A847' : '1px solid rgba(255, 255, 255, 0.05)',
                boxShadow: isHovered 
                  ? '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(243, 168, 71, 0.15)' 
                  : '0 10px 30px rgba(0, 0, 0, 0.3)',
                borderRadius: '20px',
                textAlign: 'left',
                overflow: 'hidden',
                transform: isHovered ? 'translateY(-10px)' : 'translateY(0px)',
                transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                cursor: 'pointer'
              }}
            >
              {/* Dress Images Overlay - கார்டுகளின் பின்னணியில் ஜொலிக்கும் ஆடைகள் */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${exp.img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // மவுஸ் கொண்டு செல்லும்போது டிரஸ் டிசைன் இன்னும் அழகாகப் பளிச்சென்று தெரியும்
                opacity: isHovered ? '0.35' : '0.15', 
                mixBlendMode: 'luminosity',
                transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.6s ease',
                pointerEvents: 'none'
              }} />

              {/* Smooth Gradient overlay to protect text readability */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, #140E11 50%, rgba(20, 14, 17, 0.7) 100%)',
                zIndex: 1,
                pointerEvents: 'none'
              }} />

              <div style={{ position: 'relative', zIndex: 2 }}>
                {/* 01, 02, 03, 04 Numbers - Clean Rounded Style */}
                <div style={{ 
                  color: isHovered ? '#140E11' : '#F3A847', 
                  backgroundColor: isHovered ? '#F3A847' : 'rgba(255, 255, 255, 0.03)',
                  fontSize: '0.9rem', 
                  fontWeight: 'bold', 
                  marginBottom: '2.5rem', 
                  fontFamily: 'serif',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  border: isHovered ? '1px solid #F3A847' : '1px solid rgba(243, 168, 71, 0.3)',
                  transition: 'all 0.3s ease'
                }}>
                  0{idx + 1}
                </div>
                
                <h4 style={{ 
                  color: '#FFFDF9', 
                  fontSize: '1.1rem', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em', 
                  marginBottom: '1rem',
                  fontWeight: '600'
                }}>
                  {exp.title}
                </h4>
                
                <p style={{ 
                  color: 'rgba(255, 253, 249, 0.65)', 
                  fontSize: '0.88rem', 
                  lineHeight: '1.7', 
                  fontWeight: '300' 
                }}>
                  {exp.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}