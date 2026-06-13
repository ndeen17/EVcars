import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/* ── Full-width video hero ── */
function HeroVideo() {
  const containerRef = useRef(null)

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
        }}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/Untitled%20design.mp4" type="video/mp4" />
      </video>
    </div>
  )
}

/* ── Hero section ── */
export default function Hero() {
  return <HeroVideo />
}
