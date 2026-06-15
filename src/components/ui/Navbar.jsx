import { useState } from 'react'

export default function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <>
      <style>{`
        .nav-search {
          font-family: var(--body);
          font-size: 13px;
          padding: 9px 14px;
          border: 1.5px solid var(--line);
          border-radius: 8px;
          background: #ffffff;
          color: var(--ink);
          outline: none;
          transition: border-color .15s;
          width: 100%;
          flex: 1;
          min-width: 0;
        }
        .nav-search:focus { border-color: var(--cobalt); }
        .nav-search-wrap { flex: 1; display: flex; min-width: 0; }
        .nav-btn-text-full { display: inline; }
        .nav-btn-text-short { display: none; }

        @media (max-width: 559px) {
          .nav-search-wrap { display: none; }
          .nav-btn-text-full { display: none; }
          .nav-btn-text-short { display: inline; }
        }
      `}</style>

      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 20px',
        background: 'rgba(255,255,255,0.94)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
        boxShadow: '0 2px 12px rgba(21,23,28,.06)',
      }}>

        {/* Brand */}
        <a href="#" style={{
          fontFamily: 'var(--display)',
          fontWeight: 700,
          fontSize: '17px',
          letterSpacing: '.03em',
          color: 'var(--ink)',
          flexShrink: 0,
        }}>
          ev<span style={{ color: 'var(--cobalt)' }}>World</span>
        </a>

        {/* Search — hidden below 560px */}
        <div className="nav-search-wrap">
          <input
            type="text"
            placeholder="Search vehicles..."
            className="nav-search"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>

        {/* Spacer on mobile so button stays right */}
        <div style={{ flex: 1 }} className="nav-spacer-mobile" />

        {/* CTA */}
        <button
          className="btn btn-primary"
          style={{ padding: '10px 18px', fontSize: '13px', whiteSpace: 'nowrap', flexShrink: 0 }}
          onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="nav-btn-text-full">Book a test drive</span>
          <span className="nav-btn-text-short">Test drive</span>
        </button>
      </nav>

      <style>{`
        @media (min-width: 560px) { .nav-spacer-mobile { display: none; } }
      `}</style>
    </>
  )
}
