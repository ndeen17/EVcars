import { useState } from 'react'
import { useCarStore } from '../../store/useCarStore'
import { CAR_COLORS, CAR_MODELS } from '../../lib/colors'

const WHEEL_OPTIONS = [
  { name: '19" Aero',    desc: 'Maximum range. +18 km EPA.' },
  { name: '21" Sport',   desc: 'Performance stance.' },
  { name: '22" Turbine', desc: 'Signature Volta look.' },
]
const AUTOPILOT_OPTIONS = [
  { name: 'Standard',         price: 0,       desc: 'Traffic-aware cruise, autosteer.' },
  { name: 'Full Self-Driving', price: 2500000, desc: 'Navigate on Autopilot, auto lane change, Summon.' },
]

const fmtN = n => '₦' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm'

export default function Configurator() {
  const activeColor = useCarStore(s => s.activeColor)
  const activeModel = useCarStore(s => s.activeModel)
  const setActiveColor = useCarStore(s => s.setActiveColor)
  const [wheel, setWheel] = useState(0)
  const [autopilot, setAutopilot] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const base = CAR_MODELS[activeModel].price
  const total = base + AUTOPILOT_OPTIONS[autopilot].price

  if (submitted) return (
    <section id="configure">
      <div className="section-inner" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="card fade-up visible" style={{ padding: '48px', textAlign: 'center', maxWidth: '440px' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '32px', color: 'var(--cobalt)', marginBottom: '16px' }}>✓</div>
          <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', letterSpacing: '.04em', marginBottom: '12px' }}>Order Received</h3>
          <p style={{ color: 'var(--steel)', lineHeight: 1.7, marginBottom: '20px', fontSize: '15px' }}>
            Your {activeColor.name} {CAR_MODELS[activeModel].name} with {WHEEL_OPTIONS[wheel].name} wheels has been reserved. Our team will confirm on WhatsApp within the hour.
          </p>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--cobalt)', letterSpacing: '.12em' }}>
            ORDER #{Math.floor(Math.random() * 900000 + 100000)}
          </div>
        </div>
      </div>
    </section>
  )

  return (
    <section id="book">
      <style>{`@media(max-width:767px){.cfg-summary{position:static!important;top:auto!important}}`}</style>
      <div className="section-inner">
        <div className="sec-head fade-up">
          <div>
            <div className="eyebrow" style={{ marginBottom: '8px' }}>No obligation</div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(26px,3vw,38px)' }}>Book a test drive</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px', alignItems: 'start' }}>
          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Colour */}
            <div className="fade-up">
              <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '12px' }}>Exterior Colour</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {CAR_COLORS.map((c, i) => (
                  <button key={i} className={`swatch${activeColor.name === c.name ? ' active' : ''}`}
                    style={{ background: c.hex, width: '36px', height: '36px' }}
                    aria-label={c.name} onClick={() => setActiveColor(c)} />
                ))}
                <span style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--steel)', marginLeft: '6px' }}>{activeColor.name}</span>
              </div>
            </div>

            {/* Wheels */}
            <div className="fade-up">
              <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '12px' }}>Wheels</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {WHEEL_OPTIONS.map((w, i) => (
                  <button key={i} onClick={() => setWheel(i)} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 16px', background: wheel === i ? 'rgba(31,59,255,.05)' : 'var(--paper)',
                    border: wheel === i ? '1.5px solid rgba(31,59,255,.35)' : '1.5px solid var(--line)',
                    borderRadius: '12px', cursor: 'pointer', textAlign: 'left',
                    transition: 'all .15s',
                  }}>
                    <div>
                      <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '14px' }}>{w.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--steel)', marginTop: '2px' }}>{w.desc}</div>
                    </div>
                    {wheel === i && <span style={{ color: 'var(--cobalt)', fontWeight: 700 }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Autopilot */}
            <div className="fade-up">
              <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '12px' }}>Autopilot</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {AUTOPILOT_OPTIONS.map((opt, i) => (
                  <button key={i} onClick={() => setAutopilot(i)} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 16px', background: autopilot === i ? 'rgba(31,59,255,.05)' : 'var(--paper)',
                    border: autopilot === i ? '1.5px solid rgba(31,59,255,.35)' : '1.5px solid var(--line)',
                    borderRadius: '12px', cursor: 'pointer', textAlign: 'left',
                    transition: 'all .15s',
                  }}>
                    <div>
                      <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '14px' }}>{opt.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--steel)', marginTop: '2px' }}>{opt.desc}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: opt.price ? 'var(--cobalt)' : 'var(--steel)', whiteSpace: 'nowrap', marginLeft: '12px' }}>
                      {opt.price ? `+${fmtN(opt.price)}` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="card fade-up cfg-summary" style={{ padding: '28px', position: 'sticky', top: '80px' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '20px' }}>Order Summary</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {[
                [CAR_MODELS[activeModel].name + ' — Base', fmtN(base)],
                [activeColor.name, 'Included'],
                [WHEEL_OPTIONS[wheel].name, 'Included'],
                [AUTOPILOT_OPTIONS[autopilot].name, AUTOPILOT_OPTIONS[autopilot].price ? '+' + fmtN(AUTOPILOT_OPTIONS[autopilot].price) : 'Included'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ color: 'var(--steel)' }}>{k}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--steel)' }}>Total</span>
              <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '28px', letterSpacing: '-.02em', color: 'var(--ink)' }}>{fmtN(total)}</span>
            </div>

            <p style={{ fontSize: '12px', color: 'var(--steel)', lineHeight: 1.6, marginBottom: '20px' }}>
              Duty paid. Eligible for ₦1.2m federal EV incentive. Delivery 6–8 weeks from Victoria Island.
            </p>

            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', borderRadius: '12px', padding: '14px' }}
              onClick={() => setSubmitted(true)}>
              Place Order
            </button>
            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', borderRadius: '12px', padding: '13px', marginTop: '10px' }}>
              Schedule Test Drive
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
