import { useEffect, useRef, useState } from 'react'
import { useIntersection } from '../../hooks/useIntersection'
import { CAR_MODELS } from '../../lib/colors'
import { useCarStore } from '../../store/useCarStore'

function AnimatedNumber({ target, decimals, running }) {
  const [cur, setCur] = useState(0)
  const raf = useRef()

  useEffect(() => {
    if (!running) return
    const t0 = performance.now(), dur = 700, from = cur
    const step = ts => {
      const k = Math.min((ts - t0) / dur, 1)
      const e = 1 - Math.pow(1 - k, 3)
      setCur(from + (target - from) * e)
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [running, target])

  return <>{decimals === 1 ? cur.toFixed(1) : Math.floor(cur).toLocaleString()}</>
}

export default function Performance() {
  const { ref, visible } = useIntersection(0.2)
  const activeModel = useCarStore(s => s.activeModel)
  const m = CAR_MODELS[activeModel]

  const stats = [
    { val: m.range, unit: 'km',   label: 'Range',     dec: 0, desc: 'Single charge, mixed conditions.' },
    { val: m.accel, unit: 's',    label: '0–100 km/h', dec: 1, desc: 'Dual motor, launch control.' },
    { val: m.batt,  unit: 'kWh',  label: 'Battery',   dec: 0, desc: 'Liquid-cooled cell pack.' },
    { val: m.top,   unit: 'km/h', label: 'Top speed', dec: 0, desc: 'Software-governed.' },
  ]

  return (
    <section id="performance" ref={ref} style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="section-inner">
        <div className="sec-head fade-up">
          <div>
            <div className="eyebrow" style={{ marginBottom: '8px' }}>Performance</div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(22px,4vw,38px)' }}>Numbers that matter.</h2>
          </div>
          <p className="sec-sub">Every figure tested on Nigerian roads, not European test cycles.</p>
        </div>

        <style>{`@media(max-width:600px){.perf-grid{grid-template-columns:repeat(2,1fr)!important;gap:0.5px!important}}`}</style>
        <div className="perf-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1px', background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
          {stats.map((s, i) => (
            <div key={i} className="fade-up" style={{ background: 'var(--paper)', padding: '28px 22px', transitionDelay: `${i * .08}s` }}>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: 600, fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-.03em', lineHeight: 1, color: 'var(--ink)', marginBottom: '6px' }}>
                <AnimatedNumber target={s.val} decimals={s.dec} running={visible} />
                <small style={{ fontSize: '13px', color: 'var(--steel)', fontWeight: 500, marginLeft: '3px' }}>{s.unit}</small>
              </div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '8px' }}>{s.label}</div>
              <div style={{ fontSize: '13px', color: 'var(--steel)' }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
