import { lazy, Suspense, useEffect } from 'react'
import Preloader from './components/ui/Preloader'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import VideoScrubber from './components/sections/VideoScrubber'
import ModelSelector from './components/sections/ModelSelector'

const Features     = lazy(() => import('./components/sections/Features'))
const Footer       = lazy(() => import('./components/sections/Footer'))

export default function App() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Fade-up observer — re-attaches when lazy sections mount
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.12 }
    )
    const attach = () => document.querySelectorAll('.fade-up').forEach(el => obs.observe(el))
    attach()
    const mo = new MutationObserver(attach)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { obs.disconnect(); mo.disconnect() }
  }, [])

  return (
    <>
      <Preloader />
      <div>
        <Navbar />
        <Hero />
        <VideoScrubber />
        <ModelSelector />
        <Suspense fallback={<div style={{ height: '100vh' }} />}>
          <Features />
          <Footer />
        </Suspense>
      </div>
    </>
  )
}
