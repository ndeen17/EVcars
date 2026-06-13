import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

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
        minHeight: '75vh',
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

      {/* Model name badge overlay - removed */}
      {/* Badge is now only in ModelSelector */}
    </div>
  )
}

/* ── Hero section ── */
export default function Hero() {
  return <HeroVideo />
}
