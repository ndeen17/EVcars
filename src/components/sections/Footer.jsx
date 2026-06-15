const LINKS = {
  Fleet:      ['Changan Deepal', 'Toyota BZ3', 'GAC Aion Y Plus'],
  Ownership:  ['Finance', 'Insurance', 'Trade-in', 'Test drive'],
  Service:    ['Home charging', 'Warranty', 'Nationwide delivery', 'Software'],
  Company:    ['About us', 'Careers', 'Press', 'Contact'],
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '32px 16px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: '24px', marginBottom: '32px' }}>
          <div>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '16px', letterSpacing: '.04em', color: 'var(--ink)', marginBottom: '6px' }}>
              <span style={{ color: 'var(--ink)' }}>ev</span><span style={{ color: 'var(--cobalt)' }}>World</span>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '10px' }}>
              By African Motor Works
            </div>
            <p style={{ fontSize: '12px', color: 'var(--steel)', lineHeight: 1.6 }}>
              Abuja, Nigeria
            </p>
            <p style={{ fontSize: '12px', color: 'var(--steel)', marginTop: '4px' }}>
              <a href="tel:08163841124" style={{ color: 'var(--cobalt)' }}>08163841124</a>
            </p>
            <p style={{ fontSize: '12px', color: 'var(--steel)', marginTop: '2px' }}>
              <a href="mailto:support@evworld.ng" style={{ color: 'var(--cobalt)' }}>support@evworld.ng</a>
            </p>
          </div>

          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '10px' }}>
                {group}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ fontSize: '12px', color: 'var(--steel)', transition: 'color .15s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--ink)'}
                      onMouseLeave={e => e.target.style.color = 'var(--steel)'}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div style={{ background: 'var(--porcelain)', border: '1px solid var(--line)', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>Have questions? Chat with us on WhatsApp</div>
            <div style={{ fontSize: '11px', color: 'var(--steel)' }}>Our team responds within minutes, 7 days a week</div>
          </div>
          <a href="https://wa.me/2348163841124" target="_blank" rel="noopener noreferrer"
            className="btn btn-primary" style={{ background: '#25d366', flexShrink: 0, padding: '10px 18px', fontSize: '12px' }}>
            WhatsApp us
          </a>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{ fontSize: '11px', color: 'var(--steel)' }}>© 2026 evWorld · African Motor Works Nigeria Ltd.</span>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Privacy', 'Terms', 'Legal'].map(item => (
              <a key={item} href="#" style={{ fontSize: '11px', color: 'var(--steel)', transition: 'color .15s' }}
                onMouseEnter={e => e.target.style.color = 'var(--ink)'}
                onMouseLeave={e => e.target.style.color = 'var(--steel)'}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
