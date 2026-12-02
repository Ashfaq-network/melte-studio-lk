import { useCallback } from 'react'
import { useLenis } from 'lenis/react'

export function useScrollTo() {
  const lenis = useLenis()

  return useCallback((target, options = {}) => {
    if (target == null) return

    if (lenis) {
      lenis.scrollTo(target, { offset: -100, duration: 1.2, ...options })
      return
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [lenis])
}
