import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function VideoScrubber() {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const [videoDuration, setVideoDuration] = useState(0)
  const [isPrefersReducedMotion, setIsPrefersReducedMotion] = useState(false)

  // Check for prefers-reduced-motion
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsPrefersReducedMotion(prefersReduced)
  }, [])

  useEffect(() => {
    if (!videoRef.current || isPrefersReducedMotion) return

    const video = videoRef.current
    const container = containerRef.current

    // Get video metadata
    const handleLoadedMetadata = () => {
      const duration = video.duration
      setVideoDuration(duration)

      // Create ScrollTrigger animation
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5, // Smooth scrubbing with 0.5s lag
          markers: false,
          onUpdate: (self) => {
            // Map scroll progress (0-1) to video time
            const currentTime = duration * self.progress
            video.currentTime = currentTime
          },
        },
      })

      return () => {
        timeline.kill()
        ScrollTrigger.getAll().forEach(trigger => trigger.kill())
      }
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
    }
  }, [isPrefersReducedMotion])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '300vh', // 3x viewport height for smooth scrolling
        background: '#ffffff',
      }}
    >
      {/* Sticky video container */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          background: '#04095c',
        }}
      >
        {/* Video element */}
        <video
          ref={videoRef}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: isPrefersReducedMotion ? 'none' : 'block',
          }}
          preload="auto"
          muted
          playsInline
          autoPlay={isPrefersReducedMotion}
          loop={isPrefersReducedMotion}
        >
          <source src="/scrolling-video.mp4" type="video/mp4" />
        </video>

        {/* Fallback for prefers-reduced-motion: auto-playing video */}
        {isPrefersReducedMotion && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#04095c',
              color: '#fff',
              fontFamily: 'var(--body)',
              fontSize: '14px',
              textAlign: 'center',
              padding: '20px',
            }}
          >
            <p>Video plays automatically (reduced motion preference detected)</p>
          </div>
        )}

        {/* Gradient overlay for text readability if needed */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.1) 0%, transparent 40%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  )
}
