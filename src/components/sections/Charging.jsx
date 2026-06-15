import { useEffect, useRef, useState } from 'react'
import { useIntersection } from '../../hooks/useIntersection'

function BatteryBar({ running }) {
  const [level, setLevel] = useState(18)
  const raf = useRef()

  useEffect(() => {
    if (!running) return
    const t0 = performance.now(), dur = 2800, from = 18
    const step = ts => {
      const k = Math.min((ts - t0) / dur, 1)
      const e = 1 - Math.pow(1 - k, 2)
      setLevel(from + (100 - from) * e)
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [running])

  const pct = Math.floor(level)

  return (
    <div style={{ position: 'relative', height: '52px', border: '1px solid var(--line)', borderRadius: '10px', overflow: 'hidden', background: 'var(--porcelain)' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, background: 'var(--cobalt)', transition: 'width .05s linear', opacity: .12 + pct * .004 }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '18px', letterSpacing: '-.02em', color: 'var(--ink)' }}>
        {pct}%
      </div>
    </div>
  )
}

export default function Charging() {
  const { ref, visible } = useIntersection(0.25)

  return (
    <section id="charging" ref={ref} style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '32px', alignItems: 'center' }}>
          <div>
            <div className="eyebrow fade-up" style={{ marginBottom: '8px' }}>Charging</div>
            <h2 className="display-heading fade-up" style={{ fontSize: 'clamp(22px,4vw,38px)', marginBottom: '12px' }}>
              Stop counting<br />minutes.
            </h2>
            <p className="fade-up" style={{ color: 'var(--steel)', fontSize: '14px', lineHeight: 1.65, marginBottom: '20px', maxWidth: '40ch' }}>
              The 800V architecture charges faster than anything else on the market. Plug in, grab a coffee, drive 200 km more.
            </p>
            <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '1px', background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              {[['250 kW','Peak charge'],['200 km','Added in 15 min'],['28 min','Full charge'],['₦0','Home charger install']].map(([v, l]) => (
                <div key={l} style={{ background: 'var(--paper)', padding: '14px 12px' }}>
                  <div style={{ fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '16px', letterSpacing: '-.02em', color: 'var(--ink)' }}>{v}</div>
                  <div style={{ fontSize: '9px', color: 'var(--steel)', fontWeight: 600, letterSpacing: '.04em', textTransform: 'uppercase', marginTop: '3px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card fade-up" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--steel)' }}>Battery Level</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--cobalt)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--cobalt)', opacity: visible ? 1 : 0.3 }} />
                {visible ? 'Charging' : 'Idle'}
              </span>
            </div>

            <BatteryBar running={visible} />

            <div style={{ padding: '16px', background: 'rgba(31,59,255,.04)', border: '1px solid rgba(31,59,255,.12)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--cobalt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>⚡</div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px' }}>Home Charger — Free install</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--steel)' }}>7.4 kW · Full charge overnight</div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--steel)', lineHeight: 1.65 }}>
              Every purchase includes a certified 7.4 kW wall charger installed at your home or office. Full charge from empty while you sleep.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
