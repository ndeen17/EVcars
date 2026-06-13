import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'performance', label: 'Performance' },
  { id: 'model', label: 'Model' },
  { id: 'order', label: 'Color' },
  { id: 'interior', label: 'Interior' },
]

export default function ScrollDots() {
  const [active, setActive] = useState('hero')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      style={{
        position: 'fixed',
        right: '2rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease',
      }}
      className="hidden md:flex"
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            data-hover
            onClick={() => scrollTo(id)}
            title={label}
            style={{
              width: isActive ? '24px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: isActive ? 'var(--color-accent)' : 'rgba(255,255,255,0.25)',
              border: 'none',
              cursor: 'none',
              padding: 0,
              transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: isActive ? '0 0 8px var(--color-accent)' : 'none',
            }}
            aria-label={`Navigate to ${label}`}
          />
        )
      })}
    </div>
  )
}
