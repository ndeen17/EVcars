const LINKS = {
  Fleet:      ['Changan Deepal', 'Toyota BZ3', 'GAC Aion Y Plus'],
  Ownership:  ['Finance', 'Insurance', 'Trade-in', 'Test drive'],
  Service:    ['Home charging', 'Warranty', 'Nationwide delivery', 'Software'],
  Company:    ['About us', 'Careers', 'Press', 'Contact'],
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '56px 28px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '40px', marginBottom: '48px' }}>
          <div>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '18px', letterSpacing: '.04em', color: 'var(--ink)', marginBottom: '8px' }}>
              <span style={{ color: 'var(--ink)' }}>ev</span><span style={{ color: 'var(--cobalt)' }}>World</span>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '12px' }}>
              By African Motor Works
            </div>
            <p style={{ fontSize: '13px', color: 'var(--steel)', lineHeight: 1.7 }}>
              Abuja, Nigeria
            </p>
            <p style={{ fontSize: '13px', color: 'var(--steel)', marginTop: '6px' }}>
              <a href="tel:08163841124" style={{ color: 'var(--cobalt)' }}>08163841124</a>
            </p>
            <p style={{ fontSize: '13px', color: 'var(--steel)', marginTop: '2px' }}>
              <a href="mailto:support@evworld.ng" style={{ color: 'var(--cobalt)' }}>support@evworld.ng</a>
            </p>
          </div>

          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--steel)', marginBottom: '14px' }}>
                {group}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ fontSize: '14px', color: 'var(--steel)', transition: 'color .15s' }}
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
        <div style={{ background: 'var(--porcelain)', border: '1px solid var(--line)', borderRadius: '14px', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>Have questions? Chat with us on WhatsApp</div>
            <div style={{ fontSize: '13px', color: 'var(--steel)' }}>Our team responds within minutes, 7 days a week</div>
          </div>
          <a href="https://wa.me/2348163841124" target="_blank" rel="noopener noreferrer"
            className="btn btn-primary" style={{ background: '#25d366', flexShrink: 0 }}>
            WhatsApp us
          </a>
        </div>

        <div style={{ borderTop: '1px solid var(--line)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '13px', color: 'var(--steel)' }}>© 2026 evWorld · African Motor Works Nigeria Ltd.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy', 'Terms', 'Legal'].map(item => (
              <a key={item} href="#" style={{ fontSize: '13px', color: 'var(--steel)', transition: 'color .15s' }}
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
