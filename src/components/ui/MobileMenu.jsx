import { useState, useEffect } from 'react'

const LINKS = [
  { label: 'Model', href: '#model' },
  { label: 'Performance', href: '#performance' },
  { label: 'Interior', href: '#interior' },
  { label: 'Order', href: '#order' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      {/* Hamburger button — only visible on mobile */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
        className="md:hidden"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'none',
          padding: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          zIndex: 9001,
          position: 'relative',
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'block',
              width: i === 1 ? '24px' : '18px',
              height: '1px',
              background: open ? 'var(--color-accent)' : 'var(--color-text)',
              transition: 'all 0.3s ease',
              transformOrigin: 'left center',
              transform: open
                ? i === 0 ? 'rotate(45deg) translateY(-1px)'
                : i === 2 ? 'rotate(-45deg) translateY(1px)'
                : 'scaleX(0)'
                : 'none',
            }}
          />
        ))}
      </button>

      {/* Full-screen overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(8,8,8,0.97)',
          backdropFilter: 'blur(20px)',
          zIndex: 9000,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '0 2.5rem',
          pointerEvents: open ? 'all' : 'none',
          opacity: open ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
        onClick={close}
      >
        <nav onClick={e => e.stopPropagation()}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {LINKS.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={close}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.5rem, 10vw, 4rem)',
                    fontWeight: 700,
                    color: 'var(--color-text)',
                    textDecoration: 'none',
                    letterSpacing: '-0.02em',
                    display: 'block',
                    padding: '0.3rem 0',
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `opacity 0.4s ease ${0.1 + i * 0.07}s, transform 0.4s ease ${0.1 + i * 0.07}s`,
                  }}
                  onMouseEnter={e => e.target.style.color = 'var(--color-accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--color-text)'}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            style={{
              marginTop: '3rem',
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.4s ease 0.4s, transform 0.4s ease 0.4s',
            }}
          >
            <button
              onClick={close}
              style={{
                background: 'var(--color-accent)',
                color: '#000',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '1rem 2.5rem',
                border: 'none',
                cursor: 'none',
              }}
            >
              Order Now
            </button>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: '2.5rem',
              left: '2.5rem',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              color: 'var(--color-muted)',
              textTransform: 'uppercase',
              opacity: open ? 1 : 0,
              transition: 'opacity 0.4s ease 0.5s',
            }}
          >
            © 2025 Volta Electric
          </div>
        </nav>
      </div>
    </>
  )
}
