import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useCarStore } from '../../store/useCarStore'
import { CAR_MODELS } from '../../lib/colors'

/* ── Full-width video hero ── */
function HeroVideo() {
  const containerRef = useRef(null)
  const activeModel = useCarStore(s => s.activeModel)
  const model = CAR_MODELS[activeModel]

  // Fade in on mount
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.style.opacity = '0'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 1.2s ease'
      el.style.opacity = '1'
    })
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'var(--ink)',
        overflow: 'hidden',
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
          filter: 'blur(0.4px)',
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased',
        }}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Model name badge overlay */}
      <div style={{
        position: 'absolute',
        bottom: '28px',
        right: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 18px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderRadius: '999px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
      }}>
        <span style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '24px',
          height: '24px',
          background: 'var(--cobalt)',
          borderRadius: '50%',
          color: '#fff',
          fontWeight: 700,
          fontSize: '12px',
        }}>
          ⚡
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{
            fontFamily: 'var(--display)',
            fontWeight: 700,
            fontSize: '13px',
            letterSpacing: '.02em',
            color: 'var(--ink)',
            lineHeight: 1,
          }}>
            {model.name}
          </span>
          <span style={{
            fontFamily: 'var(--mono)',
            fontSize: '10px',
            letterSpacing: '.1em',
            color: 'var(--steel)',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}>
            Premium EV
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── Hero section ── */
export default function Hero() {
  return <HeroVideo />
}
