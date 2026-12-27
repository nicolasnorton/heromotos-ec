import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/motion.js'

export default function SmoothScroll({ path, locked = false }) {
  const lenisRef = useRef(null)
  const barRef = useRef(null)
  const prevPathRef = useRef(path)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let lenis = null
    let tickerFn = null

    const updateBar = () => {
      const bar = barRef.current
      if (!bar) return
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      bar.style.transform = `scaleX(${progress})`
    }

    if (!reduced) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      })
      lenisRef.current = lenis
      window.__heroLenis = lenis

      lenis.on('scroll', () => {
        ScrollTrigger.update()
        updateBar()
      })

      tickerFn = (time) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
    }

    window.addEventListener('scroll', updateBar, { passive: true })
    window.addEventListener('resize', updateBar, { passive: true })
    updateBar()

    return () => {
      window.removeEventListener('scroll', updateBar)
      window.removeEventListener('resize', updateBar)
      if (tickerFn) gsap.ticker.remove(tickerFn)
      if (lenis) {
        lenis.destroy()
        if (window.__heroLenis === lenis) delete window.__heroLenis
      }
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (locked) lenis.stop()
    else lenis.start()
  }, [locked])

  useEffect(() => {
    if (prevPathRef.current === path) return
    prevPathRef.current = path
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (barRef.current) barRef.current.style.transform = 'scaleX(0)'
    })
    return () => cancelAnimationFrame(id)
  }, [path])

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />
}
