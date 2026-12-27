import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from './Router.jsx'
import { HUNK_FLAGSHIP_URL } from '../data/models.js'
import { gsap, prefersReducedMotion } from '../utils/motion.js'
import './ScrollShowcase.css'

const ACTS = [
  {
    id: 'hunk-160r-4v',
    label: 'Urbana Flagship',
    name: 'Hunk 160R 4V',
    watermark: 'HUNK',
    image: '/official/Hunk160R-4VPro_verdeNeon.png',
    copy: 'Naked urbana de 4 válvulas con refrigeración por aceite, horquilla invertida KYB y frenos ABS monocanal. Domina la ciudad con respuesta inmediata.',
    cc: '163.24 cc',
    ccPct: 82,
    hp: '16.63 HP',
    hpPct: 88,
    price: '$3,671',
    pricePct: 71,
    ctaLabel: 'Abrir experiencia 360°',
    externalHref: HUNK_FLAGSHIP_URL,
    secondaryTo: '/urbanas/hunk-160r-4v',
    secondaryLabel: 'Ver ficha técnica',
  },
  {
    id: 'xpulse-200-pro-4v',
    label: 'Doble Propósito Rally',
    name: 'Xpulse 200 Pro 4V',
    watermark: 'XPULSE',
    image: '/media/xpulse200pro.png',
    copy: 'Suspensión de largo recorrido ajustable, ADN de Hero MotoSports Team Rally y altura al suelo preparada para la sierra y trochas del Ecuador.',
    cc: '199.6 cc',
    ccPct: 100,
    hp: '18.9 HP',
    hpPct: 100,
    price: '$5,175',
    pricePct: 100,
    ctaLabel: 'Explorar Xpulse Pro',
    to: '/doble-proposito/xpulse-200-pro-4v',
  },
  {
    id: 'xoom-125',
    label: 'Scooter Urbano',
    name: 'Xoom 125',
    watermark: 'XOOM',
    image: '/media/xoom125.png',
    copy: 'Ágil, económica y equipada con transmisión automática CVT para moverte sin esfuerzo por el tráfico diario con estilo contemporáneo.',
    cc: '124.6 cc',
    ccPct: 62,
    hp: '9.8 HP',
    hpPct: 52,
    price: '$2,781',
    pricePct: 54,
    ctaLabel: 'Ver Xoom 125',
    to: '/scooter/xoom-125',
  },
  {
    id: 'eco-150',
    label: 'Trabajo Pesado',
    name: 'Eco 150',
    watermark: 'ECO 150',
    image: '/media/eco-150.png',
    copy: 'Durabilidad comprobada, bajo costo de mantenimiento y torque constante para largas jornadas de trabajo con 5 años o 60,000 km de respaldo oficial.',
    cc: '149.1 cc',
    ccPct: 75,
    hp: '13.4 HP',
    hpPct: 71,
    price: '$2,133',
    pricePct: 41,
    ctaLabel: 'Ver Eco 150',
    to: '/trabajo/eco-150',
  },
]

export default function ScrollShowcase({ onOpenQuote }) {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const progressLineRef = useRef(null)
  const triggerRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin || prefersReducedMotion()) return undefined

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(min-width: 905px)', () => {
        const slides = gsap.utils.toArray('.showcase-bike', pin)
        const watermarks = gsap.utils.toArray('.showcase-watermark', pin)

        gsap.set(slides, { autoAlpha: 0, scale: 0.9, x: 48 })
        gsap.set(slides[0], { autoAlpha: 1, scale: 1, x: 0 })
        gsap.set(watermarks, { autoAlpha: 0, y: 24 })
        gsap.set(watermarks[0], { autoAlpha: 1, y: 0 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                ACTS.length - 1,
                Math.max(0, Math.floor(self.progress * ACTS.length))
              )
              setActiveIdx((prev) => (prev === idx ? prev : idx))
              if (progressLineRef.current) {
                progressLineRef.current.style.transform = `scaleY(${Math.max(0.06, self.progress)})`
              }
            },
          },
        })
        triggerRef.current = tl.scrollTrigger

        ACTS.forEach((_, i) => {
          if (i === 0) return
          const t = i
          tl.to(
            slides[i - 1],
            { autoAlpha: 0, scale: 0.92, x: -56, duration: 0.55, ease: 'power2.inOut' },
            t - 0.5
          )
          tl.fromTo(
            slides[i],
            { autoAlpha: 0, scale: 0.9, x: 56 },
            { autoAlpha: 1, scale: 1, x: 0, duration: 0.55, ease: 'power2.out' },
            t - 0.35
          )
          tl.to(
            watermarks[i - 1],
            { autoAlpha: 0, y: -28, duration: 0.45, ease: 'power2.inOut' },
            t - 0.5
          )
          tl.fromTo(
            watermarks[i],
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' },
            t - 0.35
          )
        })

        // Hold final act comfortably before unpin
        tl.to({}, { duration: 0.4 })
      })
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
      triggerRef.current = null
    }
  }, [])

  const jumpToAct = (idx) => {
    setActiveIdx(idx)
    const st = triggerRef.current
    if (!st) return
    const targetY = st.start + (st.end - st.start) * ((idx + 0.12) / ACTS.length)
    if (window.__heroLenis) {
      window.__heroLenis.scrollTo(targetY, { duration: 0.9 })
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }

  const active = ACTS[activeIdx]

  return (
    <section ref={sectionRef} className="showcase-section" id="historia">
      {/* Desktop pinned scrubbed storytelling */}
      <div ref={pinRef} className="showcase-pin">
        <div className="showcase-ambient" aria-hidden="true" />
        <div className="wrap showcase-grid">
          {/* Left Rail: 4 Interactive Acts + Progress Line */}
          <div className="showcase-rail" role="tablist" aria-label="Capítulos de la gama Hero">
            <div className="showcase-rail__track" aria-hidden="true">
              <div ref={progressLineRef} className="showcase-rail__fill" />
            </div>
            {ACTS.map((act, i) => (
              <button
                key={act.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === i}
                className={'showcase-act' + (activeIdx === i ? ' is-active' : '')}
                onClick={() => jumpToAct(i)}
              >
                <span className="showcase-act__label">{act.label}</span>
                <span className="showcase-act__name">{act.name}</span>
              </button>
            ))}
          </div>

          {/* Center Stage: Ghost Watermark + Morphing Bikes */}
          <div className="showcase-stage">
            <div className="showcase-halo" aria-hidden="true" />
            <div className="showcase-watermarks" aria-hidden="true">
              {ACTS.map((act) => (
                <span key={act.id} className="showcase-watermark">
                  {act.watermark}
                </span>
              ))}
            </div>
            <div className="showcase-bikes">
              {ACTS.map((act, i) => (
                <img
                  key={act.id}
                  src={act.image}
                  alt={`Hero ${act.name}`}
                  className="showcase-bike"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
            </div>
          </div>

          {/* Right Telemetry Panel */}
          <div className="showcase-info">
            <span className="showcase-info__cat">{active.label}</span>
            <h2 className="showcase-info__title">{active.name}</h2>
            <p className="showcase-info__copy">{active.copy}</p>

            <div className="showcase-meters">
              <div className="meter">
                <div className="meter__top">
                  <span>Cilindraje</span>
                  <strong className="tabular">{active.cc}</strong>
                </div>
                <div className="meter__bar">
                  <div className="meter__fill" style={{ width: `${active.ccPct}%` }} />
                </div>
              </div>
              <div className="meter">
                <div className="meter__top">
                  <span>Potencia</span>
                  <strong className="tabular">{active.hp}</strong>
                </div>
                <div className="meter__bar">
                  <div className="meter__fill" style={{ width: `${active.hpPct}%` }} />
                </div>
              </div>
              <div className="meter">
                <div className="meter__top">
                  <span>Precio contado</span>
                  <strong className="tabular">{active.price}</strong>
                </div>
                <div className="meter__bar">
                  <div className="meter__fill meter__fill--muted" style={{ width: `${active.pricePct}%` }} />
                </div>
              </div>
            </div>

            <div className="showcase-actions">
              {active.externalHref ? (
                <a
                  href={active.externalHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  {active.ctaLabel}
                </a>
              ) : (
                <Link to={active.to} className="btn btn--primary">
                  {active.ctaLabel}
                </Link>
              )}
              {active.secondaryTo ? (
                <Link to={active.secondaryTo} className="text-link">
                  {active.secondaryLabel}
                </Link>
              ) : (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => onOpenQuote(active.name)}
                >
                  Cotizar ahora
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile clean swipeable scroll-snap rail (zero trapped pin) */}
      <div className="showcase-mobile-wrap">
        <div className="showcase-mobile__head wrap">
          <h2>Gama destacada</h2>
          <span>Desliza para explorar</span>
        </div>
        <div className="showcase-mobile">
          {ACTS.map((act) => (
            <article key={act.id} className="showcase-mobile__card">
              <div className="showcase-mobile__media">
                <img src={act.image} alt={`Hero ${act.name}`} loading="lazy" decoding="async" />
              </div>
              <span className="showcase-info__cat">{act.label}</span>
              <h3 className="showcase-mobile__title">{act.name}</h3>
              <p className="showcase-mobile__copy">{act.copy}</p>
              <div className="showcase-mobile__specs tabular">
                <span>{act.cc}</span>
                <span>{act.hp}</span>
                <strong>{act.price}</strong>
              </div>
              <div className="showcase-actions">
                {act.externalHref ? (
                  <a
                    href={act.externalHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary"
                  >
                    {act.ctaLabel}
                  </a>
                ) : (
                  <Link to={act.to} className="btn btn--primary">
                    {act.ctaLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
