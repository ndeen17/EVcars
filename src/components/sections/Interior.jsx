export default function Interior() {
  return (
    <section id="interior">
      <style>{`@media(max-width:767px){.interior-specs{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:480px){.interior-specs{grid-template-columns:repeat(2,1fr)!important;gap:0.5px!important}}`}</style>
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '32px', alignItems: 'center' }}>
          <div>
            <div className="eyebrow fade-up" style={{ marginBottom: '8px' }}>Interior</div>
            <h2 className="display-heading fade-up" style={{ fontSize: 'clamp(22px,4vw,38px)', marginBottom: '12px' }}>
              A cabin built for<br />the extraordinary.
            </h2>
            <p className="fade-up" style={{ color: 'var(--steel)', fontSize: '14px', lineHeight: 1.65, marginBottom: '20px', maxWidth: '40ch' }}>
              Vegan leather, 16.7M-colour ambient lighting, panoramic glass roof. The doors open to greet you. The seat remembers your profile.
            </p>

            <div className="fade-up interior-specs" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
              {[['5', 'Adults'],['68', 'cu ft cargo'],['17"', 'Display'],['22', 'Speakers'],['HEPA', 'Filter'],['8yr', 'Warranty']].map(([v, l]) => (
                <div key={l} style={{ background: 'var(--paper)', padding: '12px 10px' }}>
                  <div style={{ fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '16px', letterSpacing: '-.02em' }}>{v}</div>
                  <div style={{ fontSize: '9px', color: 'var(--steel)', fontWeight: 600, letterSpacing: '.04em', textTransform: 'uppercase', marginTop: '2px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card fade-up" style={{ padding: '20px' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--cobalt)', fontWeight: 600, marginBottom: '16px' }}>
              Auto-Present Doors
            </div>
            <p style={{ fontSize: '14px', color: 'var(--steel)', lineHeight: 1.75, marginBottom: '20px' }}>
              As you scroll through this section, the car's doors open in the 3D view above — showing you what awaits inside. In real life, they sense your approach.
            </p>
            <div style={{ padding: '12px 16px', background: 'rgba(31,59,255,.05)', border: '1px solid rgba(31,59,255,.15)', borderRadius: '10px', fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--cobalt)', letterSpacing: '.08em', textTransform: 'uppercase' }}>
              ↑ Scroll — doors open above
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
