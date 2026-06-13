import { useEffect, useState } from 'react'

export default function HUD({ scrollY }) {
  const [speed, setSpeed] = useState(0)
  const [range, setRange] = useState(405)
  const [charge, setCharge] = useState(88)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Show HUD only after hero (first 8% scroll) and hide at footer
    const total = document.body.scrollHeight - window.innerHeight || 1
    const progress = scrollY / total
    setVisible(progress > 0.04 && progress < 0.92)

    // Animate speed value based on scroll position
    const targetSpeed = Math.floor(progress * 140)
    setSpeed(targetSpeed)
    setRange(Math.max(405 - Math.floor(progress * 60), 345))
    setCharge(Math.max(88 - Math.floor(progress * 25), 63))
  }, [scrollY])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        zIndex: 50,
        display: 'flex',
        gap: '1rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        pointerEvents: 'none',
      }}
      className="hidden md:flex"
    >
      {/* Speed */}
      <HUDGauge
        value={speed}
        unit="mph"
        label="Speed"
        color="var(--color-accent)"
      />
      {/* Range */}
      <HUDGauge
        value={range}
        unit="mi"
        label="Range"
        color="var(--color-accent-cyan)"
      />
      {/* Charge */}
      <HUDGauge
        value={charge}
        unit="%"
        label="Battery"
        color={charge > 50 ? 'var(--color-accent)' : '#ffaa00'}
      />
    </div>
  )
}

function HUDGauge({ value, unit, label, color }) {
  return (
    <div
      style={{
        background: 'rgba(8,8,8,0.7)',
        border: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)',
        padding: '0.75rem 1rem',
        minWidth: '72px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1.25rem',
          lineHeight: 1,
          color,
        }}
      >
        {value}
        <span style={{ fontSize: '0.6rem', fontWeight: 400, marginLeft: '2px', color: 'rgba(255,255,255,0.4)' }}>
          {unit}
        </span>
      </div>
      <div style={{ fontSize: '0.55rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginTop: '4px' }}>
        {label}
      </div>
    </div>
  )
}
