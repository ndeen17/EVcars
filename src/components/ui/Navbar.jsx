import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'Fleet',       href: '#fleet' },
  { label: 'Technology',  href: '#technology' },
  { label: 'Test drive',  href: '#book' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', gap: '28px',
        padding: '14px 28px',
        background: 'rgba(241,241,237,.88)',
        backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
        transition: 'box-shadow .3s',
        boxShadow: scrolled ? '0 2px 12px rgba(21,23,28,.06)' : 'none',
      }}>
        <a href="#" style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '19px', letterSpacing: '.02em', color: 'var(--ink)', textDecoration: 'none' }}>
          ev<span style={{ color: 'var(--cobalt)' }}>World</span>
        </a>

        <input type="text" placeholder="Search vehicles..." style={{
          fontFamily: 'var(--body)',
          fontSize: '13px',
          padding: '8px 12px',
          border: '1px solid var(--line)',
          borderRadius: '6px',
          background: 'var(--paper)',
          color: 'var(--ink)',
          outline: 'none',
          transition: 'border-color .15s',
        }} className="hide-mobile"
          onFocus={e => e.target.style.borderColor = 'var(--cobalt)'}
          onBlur={e => e.target.style.borderColor = 'var(--line)'}
        />

        <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '.14em', color: 'var(--steel)', textTransform: 'uppercase', border: '1px solid var(--line)', padding: '3px 8px', borderRadius: '999px', background: 'var(--paper)' }}
          className="hide-mobile">Abuja · Live demo</span>

        <div style={{ display: 'flex', gap: '24px', marginLeft: 'auto', fontSize: '14px', fontWeight: 600, color: 'var(--steel)' }} className="hide-mobile">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{ transition: 'color .15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--ink)'}
              onMouseLeave={e => e.target.style.color = 'var(--steel)'}>
              {l.label}
            </a>
          ))}
        </div>

        <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.1em', color: 'var(--steel)', textTransform: 'uppercase', border: '1px solid var(--line)', padding: '4px 10px', borderRadius: '6px', background: 'transparent' }} className="hide-mobile">
          English
        </span>

        <button className="btn btn-primary hide-mobile" style={{ padding: '10px 20px', fontSize: '13px' }}
          onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}>
          Book a test drive
        </button>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu"
          style={{ marginLeft: 'auto', background: 'none', border: 'none', padding: '6px', display: 'flex', flexDirection: 'column', gap: '5px' }}
          className="show-mobile">
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', height: '1.5px', background: 'var(--ink)',
              width: i === 1 ? '22px' : '16px',
              transition: 'all .25s',
              transform: menuOpen ? (i===0 ? 'rotate(45deg) translateY(9.5px)' : i===2 ? 'rotate(-45deg) translateY(-9.5px)' : 'scaleX(0)') : 'none',
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 49,
        background: 'rgba(241,241,237,.97)',
        backdropFilter: 'blur(16px)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 28px',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity .3s ease',
      }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} onClick={close} style={{
              fontFamily: 'var(--display)', fontWeight: 700,
              fontSize: 'clamp(2rem,9vw,3.5rem)', letterSpacing: '-.01em',
              color: 'var(--ink)', padding: '.2rem 0',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
              transition: `opacity .35s ease ${.08 + i * .07}s, transform .35s ease ${.08 + i * .07}s`,
            }}
            onMouseEnter={e => e.target.style.color = 'var(--cobalt)'}
            onMouseLeave={e => e.target.style.color = 'var(--ink)'}>
              {l.label}
            </a>
          ))}
          <button className="btn btn-primary" onClick={() => { close(); document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }) }}
            style={{ width: 'fit-content', marginTop: '2rem', opacity: menuOpen ? 1 : 0, transition: `opacity .35s ease .35s` }}>
            Book a test drive
          </button>
        </nav>
      </div>

      <style>{`
        @media(min-width:768px){ .hide-mobile{display:unset!important} .show-mobile{display:none!important} }
        @media(max-width:767px){ .hide-mobile{display:none!important} .show-mobile{display:flex!important} }
      `}</style>
    </>
  )
}
