import { useState } from 'react'

export default function SoundToggle({ onToggle }) {
  const [on, setOn] = useState(false)

  const handle = () => {
    const next = !on
    setOn(next)
    onToggle?.(next)
  }

  return (
    <button
      data-hover
      onClick={handle}
      title={on ? 'Mute' : 'Unmute'}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 100,
        background: 'rgba(8,8,8,0.7)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        color: on ? 'var(--color-accent)' : 'rgba(255,255,255,0.3)',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'none',
        fontSize: '1rem',
        transition: 'color 0.2s, border-color 0.2s',
        borderColor: on ? 'rgba(200,240,0,0.2)' : 'rgba(255,255,255,0.08)',
      }}
    >
      {on ? '♪' : '♩'}
    </button>
  )
}
