import { useCarStore } from '../../store/useCarStore'
import { CAR_COLORS } from '../../lib/colors'

export default function ColorPicker() {
  const activeColor = useCarStore(s => s.activeColor)
  const setActiveColor = useCarStore(s => s.setActiveColor)

  return (
    <section id="exterior" style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '48px', alignItems: 'center' }}>
          <div>
            <div className="eyebrow fade-up" style={{ marginBottom: '10px' }}>Exterior</div>
            <h2 className="display-heading fade-up" style={{ fontSize: 'clamp(26px,3vw,38px)', marginBottom: '16px' }}>
              Your colour,<br />your statement.
            </h2>
            <p className="fade-up" style={{ color: 'var(--steel)', fontSize: '15px', lineHeight: 1.7, maxWidth: '38ch' }}>
              Every finish is a multi-layer clearcoat with UV protection. Change is reflected live on the car above.
            </p>
          </div>

          <div className="card fade-up" style={{ padding: '28px' }}>
            <div style={{ height: '6px', borderRadius: '3px', background: activeColor.hex, marginBottom: '20px', transition: 'background .4s', boxShadow: `0 0 16px ${activeColor.hex}44` }} />

            <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '18px', letterSpacing: '.04em', marginBottom: '4px' }}>
              {activeColor.name}
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--steel)', letterSpacing: '.1em', marginBottom: '24px' }}>
              Metalness {Math.round(activeColor.metalness * 100)}% · Clearcoat finish
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {CAR_COLORS.map((c, i) => (
                <button key={i} className={`swatch${activeColor.name === c.name ? ' active' : ''}`}
                  style={{ background: c.hex, width: '40px', height: '40px' }}
                  aria-label={c.name}
                  onClick={() => setActiveColor(c)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
