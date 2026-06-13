import { useState } from 'react'

export default function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      padding: '14px 28px',
      background: 'rgba(255,255,255,.88)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--line)',
      transition: 'box-shadow .3s',
      boxShadow: '0 2px 12px rgba(21,23,28,.06)',
    }}>
      {/* Logo */}
      <a href="#" style={{
        fontFamily: 'var(--display)',
        fontWeight: 700,
        fontSize: '19px',
        letterSpacing: '.02em',
        color: 'var(--ink)',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}>
        ev<span style={{ color: 'var(--cobalt)' }}>World</span>
      </a>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search vehicles..."
        style={{
          flex: 1,
          fontFamily: 'var(--body)',
          fontSize: '13px',
          padding: '8px 12px',
          border: searchFocused ? '1px solid var(--cobalt)' : '1px solid var(--line)',
          borderRadius: '6px',
          background: 'var(--paper)',
          color: 'var(--ink)',
          outline: 'none',
          transition: 'border-color .15s',
          maxWidth: '400px',
        }}
        onFocus={() => setSearchFocused(true)}
        onBlur={() => setSearchFocused(false)}
      />

      {/* Book a test drive button */}
      <button
        className="btn btn-primary"
        style={{ padding: '10px 20px', fontSize: '13px', whiteSpace: 'nowrap' }}
        onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
      >
        Book a test drive
      </button>
    </nav>
  )
}
