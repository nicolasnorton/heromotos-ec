import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function escapeHTML(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function splitMaskedReveal(element) {
  if (!element || element.dataset.maskedRevealReady === 'true') return
  const text = element.textContent.trim()
  if (!text) return
  element.setAttribute('aria-label', text)
  element.innerHTML = text
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part
      return `<span class="word-mask" aria-hidden="true"><span class="word">${escapeHTML(part)}</span></span>`
    })
    .join('')
  element.dataset.maskedRevealReady = 'true'
  element.classList.add('is-split')
}

export function initMaskedReveals(container, selector = '[data-masked-reveal]') {
  if (!container) return
  const reduced = prefersReducedMotion()
  const elements = container.querySelectorAll(selector)

  elements.forEach((element) => {
    if (reduced) {
      element.style.visibility = 'visible'
      element.style.opacity = '1'
      return
    }
    splitMaskedReveal(element)
    const words = element.querySelectorAll('.word')
    if (!words.length) return

    gsap.set(element, { autoAlpha: 1 })
    gsap.fromTo(
      words,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 0.82,
        ease: 'power3.out',
        stagger: 0.032,
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      }
    )
  })
}

export { gsap, ScrollTrigger }
