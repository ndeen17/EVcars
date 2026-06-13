export const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0)

export const isMobile = () =>
  typeof window !== 'undefined' && window.innerWidth < 768

export const isLowEndDevice = () => {
  if (typeof navigator === 'undefined') return false
  const mem = navigator.deviceMemory
  const cores = navigator.hardwareConcurrency
  if (mem && mem <= 2) return true
  if (cores && cores <= 2) return true
  return isMobile() && isTouchDevice()
}
