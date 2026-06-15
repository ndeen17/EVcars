import { CAR_MODELS } from '../../lib/colors'
import { useCarStore } from '../../store/useCarStore'

const BLURBS = {
  deepal: 'Advanced electric sedan with 420 km range, smart connectivity, and premium interior. Available now in Abuja.',
  bz3:    'Toyota\'s flagship EV sedan. 500 km range, 50 kWh pack, and the reliability you expect from Toyota — now fully electric.',
  aion:   '5-seat electric SUV built for Nigerian roads. High ground clearance, 520 km range, and 1-hour fast charging.',
}

export default function Features() {
  const setActiveModel = useCarStore(s => s.setActiveModel)
  const fmtN = n => '₦' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm'

  return (
    <section id="fleet">
      <style>{`
        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
        .feature-img   { height: 160px; overflow: hidden; border-radius: 12px 12px 0 0; background: var(--porcelain); }
        @media (max-width: 559px) {
          .features-grid { grid-template-columns: 1fr; }
          .feature-img   { height: 200px; }
        }
      `}</style>
      <div className="section-inner">
        <div className="sec-head fade-up" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: '100%', maxWidth: '600px' }}>
            <div className="eyebrow" style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <span style={{ flex: 1, height: '1px', background: 'var(--line)' }}></span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '14px' }}>⚡</span>
                ELECTRIC VEHICLE
              </span>
              <span style={{ flex: 1, height: '1px', background: 'var(--line)' }}></span>
            </div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(24px,4vw,38px)', marginBottom: '8px' }}>The fleet</h2>
          </div>
          <p className="sec-sub" style={{ textAlign: 'center' }}>Every vehicle is registered, duty paid and pre-delivery inspected at our Abuja workshop.</p>
        </div>

        <div className="features-grid">
          {Object.entries(CAR_MODELS).map(([key, m], i) => (
            <article key={key} className="card fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '12px', transitionDelay: `${i * .1}s`, padding: '0' }}>
              <div className="feature-img">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: '0 12px 12px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '15px', fontWeight: 700, letterSpacing: '.01em' }}>{m.name}</h3>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--steel)', letterSpacing: '.12em', textTransform: 'uppercase', marginTop: '2px' }}>{m.kind}</div>
                </div>

                <p style={{ fontSize: '12px', color: 'var(--steel)', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{BLURBS[key]}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 8px', fontSize: '11px' }}>
                  {[
                    ['Range',      `${m.range} km`],
                    ['0–100',      `${m.accel.toFixed(1)} s`],
                    ['Battery',    `${m.batt} kWh`],
                    ['Charge',     m.charge],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--line)', paddingBottom: '4px' }}>
                      <span style={{ color: 'var(--steel)', fontSize: '10px' }}>{k}</span>
                      <b style={{ fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '10px' }}>{v}</b>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '16px', color: 'var(--ink)' }}>{fmtN(m.price)}</span>
                  <button className="btn btn-ghost" style={{ fontSize: '11px', padding: '7px 14px' }}
                    onClick={() => { setActiveModel(key); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                    View 3D
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
