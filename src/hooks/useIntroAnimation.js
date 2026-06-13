import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export function useIntroAnimation(ready) {
  const [introComplete, setIntroComplete] = useState(false)
  const carRef = useRef(null)

  useEffect(() => {
    if (!ready) return

    // Stagger in hero text elements after preloader
    const heroEls = document.querySelectorAll('[data-intro]')
    gsap.fromTo(
      heroEls,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3,
        onComplete: () => setIntroComplete(true),
      }
    )
  }, [ready])

  return { introComplete, carRef }
}
