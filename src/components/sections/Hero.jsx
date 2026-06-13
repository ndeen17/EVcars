import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useCarStore } from '../../store/useCarStore'
import { CAR_COLORS, CAR_MODELS } from '../../lib/colors'

const MODELS_LIST = Object.entries(CAR_MODELS)

/* ── Video hero panel ── */
function HeroVideo() {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const isFirstRender = useRef(true)

  // Fade in video container on first mount
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.style.opacity = '0'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 1.2s ease'
      el.style.opacity = '1'
    })
    isFirstRender.current = false
  }, [])

  // Scroll parallax on video container
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const setY = gsap.quickSetter(el, 'y', 'px')
    const onScroll = () => setY(-window.scrollY * 0.08)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        minHeight: '480px',
        background: 'var(--porcelain)',
        willChange: 'transform',
      }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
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
        <source src="/Untitled design.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay — makes floating labels readable */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(4,9,92,0.72) 0%, rgba(4,9,92,0.18) 50%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-left badge */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          fontFamily: 'var(--mono)',
          fontSize: '11px',
          letterSpacing: '.14em',
          textTransform: 'uppercase',
          color: '#fff',
          background: 'rgba(74,144,226,0.85)',
          backdropFilter: 'blur(8px)',
          padding: '6px 12px',
          borderRadius: '999px',
          border: '1px solid rgba(255,255,255,.2)',
        }}
      >
        In Stock · Abuja
      </div>

      {/* Top-right: EV badge */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          fontFamily: 'var(--mono)',
          fontSize: '10px',
          letterSpacing: '.16em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,.75)',
        }}
      >
        100% Electric
      </div>
    </div>
  )
}

/* ── Hero ── */
export default function Hero() {
  const activeModel    = useCarStore(s => s.activeModel)
  const activeColor    = useCarStore(s => s.activeColor)
  const setActiveModel = useCarStore(s => s.setActiveModel)
  const setActiveColor = useCarStore(s => s.setActiveColor)
  const panelRef = useRef(null)

  const model = CAR_MODELS[activeModel]
  const fmtN  = n => '₦' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm'

  // Left panel fade-in
  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity .9s ease .6s, transform .9s ease .6s'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
  }, [])

  return (
    <header style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,460px) 1fr',
      alignItems: 'stretch',
      padding: 'clamp(84px,10vh,96px) 28px 28px',
      gap: '16px',
      maxWidth: '1440px',
      margin: '0 auto',
    }}>
      {/* ── Left: text panel ── */}
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '22px', padding: '8px 0 24px' }}>

        <div>
          <div className="eyebrow" style={{ marginBottom: '10px' }}>Abuja · Electric Showroom</div>
          <h1 className="display-heading" style={{ fontSize: 'clamp(32px,4.2vw,52px)', fontWeight: 700 }}>
            Drive Electric.<br />Drive Nigeria Forward.
          </h1>
        </div>

        <p style={{ color: 'var(--steel)', fontSize: '16px', maxWidth: '40ch', lineHeight: 1.65 }}>
          Premium EVs in stock, duty paid and ready to drive today. Home charger installed free with every purchase.
        </p>

        {/* Model tabs */}
        <div className="tabs" role="tablist">
          {MODELS_LIST.map(([key, m]) => (
            <button key={key} className={`tab${activeModel === key ? ' active' : ''}`}
              role="tab" aria-selected={activeModel === key}
              onClick={() => setActiveModel(key)}>
              {m.short}
            </button>
          ))}
        </div>

        {/* Paint swatches */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--steel)', letterSpacing: '.1em', textTransform: 'uppercase', minWidth: '110px' }}>
            {activeColor.name}
          </span>
          {CAR_COLORS.map((c, i) => (
            <button key={i} className={`swatch${activeColor.name === c.name ? ' active' : ''}`}
              style={{ background: c.hex }} aria-label={c.name}
              onClick={() => setActiveColor(c)} />
          ))}
        </div>

        {/* Specs */}
        <div className="specs-grid">
          {[
            { val: model.range,  unit: 'km',  label: 'Range'      },
            { val: model.accel,  unit: 's',   label: '0–100'      },
            { val: model.batt,   unit: 'kWh', label: 'Battery'    },
            { val: model.charge, unit: '',    label: 'Charge time', isStr: true },
          ].map(s => (
            <div key={s.label} className="spec-cell">
              <div className="spec-num">
                {s.isStr ? s.val : (s.label === '0–100' ? s.val.toFixed(1) : s.val)}
                {!s.isStr && <small>{s.unit}</small>}
              </div>
              <div className="spec-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '28px', letterSpacing: '-.02em', color: 'var(--ink)' }}>
            {fmtN(model.price)}
          </span>
          <span style={{ fontSize: '13px', color: 'var(--steel)' }}>Duty paid · Manufacturer warranty</span>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}>
            Reserve yours
          </button>
          <button className="btn btn-ghost" onClick={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })}>
            View the fleet
          </button>
        </div>
      </div>

      {/* ── Right: video hero ── */}
      <HeroVideo />

      <style>{`
        @media(max-width:767px){
          header {
            grid-template-columns: 1fr !important;
            padding: 0 !important;
            gap: 0 !important;
            max-width: 100% !important;
          }
          header > div:nth-child(2) {
            min-height: 58vh !important;
            order: -1;
            border-radius: 0 !important;
          }
          header > div:first-child {
            padding: 22px 1.1rem 36px !important;
            gap: 16px !important;
          }
          .specs-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media(max-width:390px){
          header > div:nth-child(2) { min-height: 52vh !important; }
        }
      `}</style>
    </header>
  )
}
