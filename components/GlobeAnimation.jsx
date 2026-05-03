'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function GlobeAnimation() {
  const [attacks, setAttacks] = useState(1432);

  useEffect(() => {
    const interval = setInterval(() => {
      setAttacks(prev => prev + Math.floor(Math.random() * 8) + 2);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      pointerEvents: 'none',
    }}>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(5px); }
        }
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseDot {
          0% { box-shadow: 0 0 0 0 rgba(211, 47, 47, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(211, 47, 47, 0); }
          100% { box-shadow: 0 0 0 0 rgba(211, 47, 47, 0); }
        }
      `}</style>

      {/* The Globe Image Layer - Isolated blend mode */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.9, 
        mixBlendMode: 'darken'
      }}>
        {/* Subtle red ambient glow behind the globe */}
        <div style={{
          position: 'absolute',
          inset: '10%',
          background: 'radial-gradient(circle, rgba(211,47,47,0.15) 0%, transparent 70%)',
          zIndex: -1
        }} />
        
        {/* Rotating and floating container for the Globe */}
        <div style={{
          position: 'absolute',
          inset: 0,
          animation: 'float 8s ease-in-out infinite alternate, slowSpin 240s linear infinite',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 95%)',
          maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 95%)',
        }}>
          <Image
            src="/images/dark_cyber_globe.png"
            alt="Redops Cyber Globe"
            fill
            style={{ 
              objectFit: 'contain', 
              filter: 'contrast(1.05) brightness(1.3) saturate(1.1) hue-rotate(-5deg)' 
            }}
            priority
          />
        </div>
      </div>

      {/* Live Attacks Counter Widget - NO blend mode here! */}
      <div style={{
        position: 'absolute',
        bottom: '2%',
        right: '10%', /* Moved to the right side of the globe container */
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(12px)',
        padding: '0.8rem 1.2rem', /* Reduced padding to make it smaller */
        borderRadius: '10px',
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1), 0 0 15px rgba(211, 47, 47, 0.05)',
        border: '1px solid rgba(211, 47, 47, 0.15)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '12px', /* Reduced gap */
      }}>
        <div style={{ 
          width: '10px', /* Smaller dot */
          height: '10px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--primary-red)',
          animation: 'pulseDot 2s infinite' 
        }} />
        <div>
          <div style={{ 
            fontSize: '0.7rem', /* Smaller label text */
            color: 'var(--text-muted)', 
            fontWeight: 700, 
            textTransform: 'uppercase', 
            letterSpacing: '1px',
            marginBottom: '2px'
          }}>
            Attacks Mitigated
          </div>
          <div style={{ 
            fontSize: '1.5rem', /* Smaller number text */
            fontWeight: 900, 
            color: 'var(--text-dark)', 
            fontFamily: 'monospace',
            lineHeight: 1
          }}>
            {attacks.toLocaleString()}<span style={{ fontSize: '0.9rem', color: 'var(--primary-red)' }}>/min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
