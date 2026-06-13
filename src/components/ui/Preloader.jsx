import { useEffect, useState } from 'react'

export default function Preloader() {
  const onComplete = null
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    let current = 0
    const interval = setInterval(() => {
      const step = current < 70 ? 2.8 : current < 90 ? 0.9 : 1.8
      current = Math.min(current + step, 100)
      setProgress(Math.floor(current))
      if (current >= 100) {
        clearInterval(interval)
        setTimeout(() => setPhase('reveal'), 300)
        setTimeout(() => { setPhase('done'); onComplete?.() }, 1400)
      }
    }, 28)
    return () => clearInterval(interval)
  }, [onComplete])

  if (phase === 'done') return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 10000,
      background: 'var(--porcelain)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: phase === 'reveal' ? 0 : 1,
      transition: phase === 'reveal' ? 'opacity 1s ease' : 'none',
      pointerEvents: phase === 'reveal' ? 'none' : 'all',
    }}>
      <div style={{
        fontFamily: 'var(--display)', fontWeight: 700,
        fontSize: '1.6rem', letterSpacing: '.22em',
        textTransform: 'uppercase', color: 'var(--ink)',
        marginBottom: '2.5rem',
        opacity: progress > 8 ? 1 : 0, transition: 'opacity .6s ease',
      }}>
        ev<span style={{ color: 'var(--cobalt)' }}>World</span>
      </div>

      <div style={{ width: '200px', height: '1px', background: 'var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${progress}%`,
          background: 'var(--cobalt)',
          transition: 'width .06s linear',
        }} />
      </div>

      <div style={{
        fontFamily: 'var(--mono)', fontSize: '11px',
        letterSpacing: '.2em', color: 'var(--steel)',
        marginTop: '1.25rem',
      }}>
        {String(progress).padStart(3, '0')}
      </div>

      <div style={{
        position: 'absolute', bottom: '2rem',
        fontFamily: 'var(--mono)', fontSize: '10px',
        letterSpacing: '.2em', textTransform: 'uppercase',
        color: 'var(--steel)',
        opacity: progress > 40 ? 1 : 0, transition: 'opacity .8s ease',
      }}>
        Electric Vehicles · Abuja, Nigeria
      </div>
    </div>
  )
}
