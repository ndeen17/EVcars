import { useRef, useCallback } from 'react'

/*
  Drop in real audio files to src/assets/sounds/ and update the paths below.
  Uses the Web Audio API for low-latency SFX.
  All sounds are optional — if the file fails to load it silently does nothing.
*/
const SOUNDS = {
  doorOpen:  '/sounds/door-open.mp3',
  doorClose: '/sounds/door-close.mp3',
  uiClick:   '/sounds/ui-click.mp3',
  uiHover:   '/sounds/ui-hover.mp3',
  ambient:   '/sounds/ambient.mp3',
}

export function useSound() {
  const ctx = useRef(null)
  const buffers = useRef({})
  const ambientSource = useRef(null)
  const muted = useRef(false)

  const getCtx = () => {
    if (!ctx.current) {
      ctx.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return ctx.current
  }

  const load = useCallback(async (name) => {
    if (buffers.current[name]) return buffers.current[name]
    try {
      const ac = getCtx()
      const res = await fetch(SOUNDS[name])
      if (!res.ok) return null
      const ab = await res.arrayBuffer()
      buffers.current[name] = await ac.decodeAudioData(ab)
      return buffers.current[name]
    } catch {
      return null
    }
  }, [])

  const play = useCallback(async (name, { volume = 1, loop = false } = {}) => {
    if (muted.current) return
    const buf = await load(name)
    if (!buf) return
    const ac = getCtx()
    const src = ac.createBufferSource()
    src.buffer = buf
    src.loop = loop
    const gain = ac.createGain()
    gain.gain.value = volume
    src.connect(gain)
    gain.connect(ac.destination)
    src.start()
    return src
  }, [load])

  const startAmbient = useCallback(async () => {
    if (ambientSource.current) return
    const src = await play('ambient', { volume: 0.08, loop: true })
    if (src) ambientSource.current = src
  }, [play])

  const stopAmbient = useCallback(() => {
    try { ambientSource.current?.stop() } catch {}
    ambientSource.current = null
  }, [])

  const toggle = useCallback(() => {
    muted.current = !muted.current
    if (muted.current) stopAmbient()
    return !muted.current
  }, [stopAmbient])

  return { play, startAmbient, stopAmbient, toggle }
}
