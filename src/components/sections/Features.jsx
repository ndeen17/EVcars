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
      <div className="section-inner">
        <div className="sec-head fade-up">
          <div>
            <div className="eyebrow" style={{ marginBottom: '8px' }}>In stock now</div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(26px,3vw,38px)' }}>The fleet</h2>
          </div>
          <p className="sec-sub">Every vehicle is registered, duty paid and pre-delivery inspected at our Abuja workshop.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '18px' }}>
          {Object.entries(CAR_MODELS).map(([key, m], i) => (
            <article key={key} className="card fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '16px', transitionDelay: `${i * .1}s`, padding: '0 0 20px' }}>
              {/* Real car photo */}
              <div style={{ height: '200px', overflow: 'hidden', borderRadius: '12px 12px 0 0', background: 'var(--porcelain)' }}>
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '18px', fontWeight: 700, letterSpacing: '.01em' }}>{m.name}</h3>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--steel)', letterSpacing: '.12em', textTransform: 'uppercase', marginTop: '3px' }}>{m.kind}</div>
                </div>

                <p style={{ fontSize: '14px', color: 'var(--steel)', lineHeight: 1.65 }}>{BLURBS[key]}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px', fontSize: '13px' }}>
                  {[
                    ['Range',      `${m.range} km`],
                    ['0–100',      `${m.accel.toFixed(1)} s`],
                    ['Battery',    `${m.batt} kWh`],
                    ['Charge time', m.charge],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--line)', paddingBottom: '6px' }}>
                      <span style={{ color: 'var(--steel)' }}>{k}</span>
                      <b style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>{v}</b>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', gap: '10px' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: '20px', color: 'var(--ink)' }}>{fmtN(m.price)}</span>
                  <button className="btn btn-ghost" style={{ fontSize: '13px', padding: '9px 18px' }}
                    onClick={() => { setActiveModel(key); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                    View in 3D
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
