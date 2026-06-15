import { useEffect, useRef } from 'react'
import { useCarStore } from '../../store/useCarStore'
import { CAR_MODELS } from '../../lib/colors'

function HeroVideo() {
  const containerRef = useRef(null)
  const activeModel = useCarStore(s => s.activeModel)
  const model = CAR_MODELS[activeModel]

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.style.opacity = '0'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 1.4s ease'
      el.style.opacity = '1'
    })
  }, [])

  return (
    <>
      <style>{`
        .hero-title {
          font-family: var(--display);
          font-weight: 700;
          font-size: clamp(1.9rem, 6.5vw, 4.5rem);
          line-height: 1.06;
          letter-spacing: -.02em;
          color: #fff;
          margin-bottom: 14px;
        }
        .hero-sub {
          font-size: clamp(13px, 2vw, 17px);
          color: rgba(255,255,255,0.76);
          max-width: 44ch;
          line-height: 1.6;
          margin-bottom: 28px;
        }
        .hero-badge-pill {
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: var(--cobalt);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .hero-badge-pill::before {
          content: '';
          display: inline-block;
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--cobalt);
          flex-shrink: 0;
        }
        .hero-cta-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        @media (max-width: 400px) {
          .hero-cta-row .btn { width: 100%; justify-content: center; }
        }
      `}</style>

      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100svh',
          background: 'var(--ink)',
          overflow: 'hidden',
          marginTop: '52px',
        }}
      >
        {/* Video background */}
        <video
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(4,9,92,0.85) 0%, rgba(4,9,92,0.3) 50%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        {/* Text overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 'clamp(20px, 5vw, 64px)',
          paddingBottom: 'clamp(32px, 6vw, 72px)',
        }}>
          <h1 className="hero-title">
            Drive Electric.<br />Drive Nigeria Forward.
          </h1>
          <p className="hero-sub">
            Premium EVs, registered and duty-paid. Pre-delivery inspected at our Abuja workshop.
          </p>
          <div className="hero-cta-row">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore the fleet
            </button>
            <button
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                border: '1.5px solid rgba(255,255,255,0.32)',
                backdropFilter: 'blur(8px)',
              }}
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book a test drive
            </button>
          </div>
        </div>

        {/* Active model badge — bottom right */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '9px 14px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          borderRadius: '999px',
          boxShadow: '0 3px 12px rgba(0,0,0,0.14)',
        }}>
          <span style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '18px', height: '18px',
            background: 'var(--cobalt)', borderRadius: '50%',
            color: '#fff', fontSize: '9px', fontWeight: 700,
          }}>⚡</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '11px', color: 'var(--ink)', lineHeight: 1 }}>
              {model.name}
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--steel)', textTransform: 'uppercase', letterSpacing: '.1em', lineHeight: 1 }}>
              Premium EV
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export default function Hero() {
  return <HeroVideo />
}
