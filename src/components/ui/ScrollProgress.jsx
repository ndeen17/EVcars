import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const lineRef = useRef(null)

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0

      if (lineRef.current) {
        lineRef.current.style.height = `${progress}%`
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div
      ref={lineRef}
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '3px',
        height: '0%',
        background: 'linear-gradient(to bottom, var(--cobalt), var(--cobalt-deep))',
        zIndex: 100,
        transition: 'height 0.1s ease-out',
        boxShadow: '0 0 8px rgba(74, 144, 226, 0.4)',
      }}
    />
  )
}
