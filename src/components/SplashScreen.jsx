import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Increment progress counter up to 100% over 2.2 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 80);

    // After 2.5s trigger smooth fade out
    const timeout = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 500);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 300);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: 'radial-gradient(circle at 50% 30%, #0d1527 0%, #050811 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      opacity: isFading ? 0 : 1,
      transform: isFading ? 'scale(1.03)' : 'scale(1)',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      pointerEvents: isFading ? 'none' : 'auto'
    }}>
      
      {/* Background Ambient Glow */}
      <div style={{
        position: 'absolute',
        width: '380px',
        height: '380px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }} />

      {/* Main Card */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        maxWidth: '480px',
        width: '100%'
      }}>
        
        {/* Animated Glowing Logo Emblem */}
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: '26px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 50px rgba(16, 185, 129, 0.5), inset 0 0 15px rgba(255,255,255,0.3)',
          marginBottom: '28px',
          animation: 'pulseGlow 2s infinite ease-in-out'
        }}>
          <ShieldCheck size={52} color="#042f20" strokeWidth={2.5} />
        </div>

        {/* Bank Title */}
        <h1 style={{
          fontSize: '2.6rem',
          fontWeight: 900,
          letterSpacing: '0.05em',
          color: '#ffffff',
          marginBottom: '8px',
          textTransform: 'uppercase',
          textShadow: '0 0 25px rgba(255,255,255,0.2)'
        }}>
          BANK OF TRUST
        </h1>

        <p style={{
          fontSize: '0.95rem',
          color: '#94a3b8',
          marginBottom: '32px',
          letterSpacing: '0.03em',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Sparkles size={16} color="#10b981" /> Securing Your Assets • Empowering Your Future
        </p>

        {/* Progress Bar Container */}
        <div style={{
          width: '100%',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '4px',
          borderRadius: '999px',
          marginBottom: '16px',
          position: 'relative'
        }}>
          <div style={{
            height: '10px',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #10b981, #3b82f6)',
            borderRadius: '999px',
            transition: 'width 0.1s linear',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.6)'
          }} />
        </div>

        {/* Status Text */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          width: '100%',
          fontSize: '0.78rem',
          color: '#64748b',
          fontWeight: 600,
          padding: '0 4px'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981' }}>
            <Lock size={12} /> 256-Bit Encrypted Secure Connection
          </span>
          <span>{progress}% Loaded</span>
        </div>

        {/* Quick Skip Button */}
        <button
          onClick={handleSkip}
          style={{
            marginTop: '36px',
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = '#10b981'}
          onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
        >
          Enter Portal Directly <ArrowRight size={14} />
        </button>

      </div>

      <style>{`
        @keyframes pulseGlow {
          0% { transform: scale(1); boxShadow: 0 0 35px rgba(16,185,129,0.4); }
          50% { transform: scale(1.04); boxShadow: 0 0 60px rgba(16,185,129,0.7); }
          100% { transform: scale(1); boxShadow: 0 0 35px rgba(16,185,129,0.4); }
        }
      `}</style>
    </div>
  );
}
