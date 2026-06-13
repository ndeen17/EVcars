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
      justifyContent: 'center',
      gap: '20px',
      padding: '14px 28px',
      background: '#ffffff',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--line)',
      boxShadow: '0 2px 12px rgba(21,23,28,.06)',
    }}>
      {/* Search bar - centered */}
      <input
        type="text"
        placeholder="Search vehicles..."
        style={{
          fontFamily: 'var(--body)',
          fontSize: '13px',
          padding: '10px 16px',
          border: searchFocused ? '2px solid var(--cobalt)' : '1px solid rgba(4,9,92,0.2)',
          borderRadius: '8px',
          background: '#04095c',
          color: '#ffffff',
          outline: 'none',
          transition: 'all .15s',
          width: '100%',
          maxWidth: '500px',
          '::placeholder': {
            color: 'rgba(255,255,255,0.5)',
          },
        }}
        onFocus={() => setSearchFocused(true)}
        onBlur={() => setSearchFocused(false)}
      />

      {/* Book a test drive button - right */}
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
