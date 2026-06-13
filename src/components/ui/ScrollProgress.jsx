import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [activeSection, setActiveSection] = useState(0)

  const sections = [
    { id: 'hero', label: 'Hero' },
    { id: 'models', label: 'Models' },
    { id: 'features', label: 'Fleet' },
    { id: 'footer', label: 'Footer' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2

      // Find which section is in view
      const heroElement = document.querySelector('header')
      const modelElement = document.querySelector('[data-section="models"]')
      const featuresElement = document.querySelector('[data-section="features"]')
      const footerElement = document.querySelector('footer')

      if (heroElement && scrollPos < heroElement.offsetTop + heroElement.offsetHeight) {
        setActiveSection(0)
      } else if (modelElement && scrollPos < modelElement.offsetTop + modelElement.offsetHeight) {
        setActiveSection(1)
      } else if (featuresElement && scrollPos < featuresElement.offsetTop + featuresElement.offsetHeight) {
        setActiveSection(2)
      } else if (footerElement) {
        setActiveSection(3)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        right: '28px',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        zIndex: 99,
      }}
    >
      {sections.map((section, index) => (
        <button
          key={section.id}
          onClick={() => {
            const element = document.querySelector(`[data-section="${section.id}"]`) || document.querySelector('header')
            element?.scrollIntoView({ behavior: 'smooth' })
          }}
          style={{
            width: activeSection === index ? '12px' : '8px',
            height: activeSection === index ? '12px' : '8px',
            borderRadius: '50%',
            background: activeSection === index ? 'var(--cobalt)' : 'var(--line)',
            border: 'none',
            cursor: 'pointer',
            transition: 'all .3s ease',
            boxShadow: activeSection === index ? '0 0 12px rgba(74,144,226,0.4)' : 'none',
          }}
          title={section.label}
        />
      ))}
    </div>
  )
}

