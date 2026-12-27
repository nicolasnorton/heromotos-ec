import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '../components/Router.jsx'
import { IconChevronLeft, IconChevronRight } from '../components/Icons.jsx'
import HeroWebGLCanvas from '../components/HeroWebGLCanvas.jsx'
import AndesTerrainCanvas from '../components/AndesTerrainCanvas.jsx'
import ScrollShowcase from '../components/ScrollShowcase.jsx'
import { CATEGORIES, HUNK_FLAGSHIP_URL, MODELS, getModelsByCategory } from '../data/models.js'
import { ECOSYSTEM_CARDS, NEWS_ITEMS } from '../data/content.js'
import { gsap, ScrollTrigger, initMaskedReveals, prefersReducedMotion } from '../utils/motion.js'
import './HomePage.css'

const HERO_FLAGSHIPS = [
  {
    id: 'hunk-160r-4v',
    name: 'Hunk 160R 4V',
    category: 'Urbana Flagship',
    image: '/official/Hunk160R-4VPro_verdeNeon.png',
    visualScale: 1,
    displacement: '163.24 cc',
    power: '16.63 HP',
    price: '$3,671',
    to: '/urbanas/hunk-160r-4v',
    externalUrl: HUNK_FLAGSHIP_URL,
  },
  {
    id: 'xpulse-200-pro-4v',
    name: 'Xpulse 200 Pro 4V',
    category: 'Doble Propósito Rally',
    image: '/media/xpulse200pro.png',
    visualScale: 1.32,
    displacement: '199.6 cc',
    power: '18.9 HP',
    price: '$5,175',
    to: '/doble-proposito/xpulse-200-pro-4v',
  },
  {
    id: 'hunk-125r',
    name: 'Hunk 125R',
    category: 'Naked Urbana',
    image: '/media/hunk125r.png',
    visualScale: 1.24,
    displacement: '124.7 cc',
    power: '10.72 HP',
    price: '$2,483',
    to: '/urbanas/hunk-125r',
  },
]

const EXECUTIVE_METRICS = [
  { target: 40, prefix: '+', suffix: ' años', title: 'Experiencia global', desc: 'Ingeniería de uso diario, durabilidad y competencia rally.' },
  { target: 130, prefix: '+', suffix: 'M', title: 'Motos vendidas', desc: 'El mayor fabricante de motocicletas y scooters del mundo.' },
  { target: 5, prefix: '', suffix: ' años', title: '60,000 km de garantía', desc: 'La cobertura oficial más extensa del mercado ecuatoriano.' },
  { target: 54, prefix: '', suffix: ' puntos', title: 'Red en 19 provincias', desc: 'Tiendas, talleres autorizados y repuestos genuinos en Ecuador.' },
]

export default function HomePage({ onOpenQuote }) {
  const rootRef = useRef(null)
  const heroBikeWrapRef = useRef(null)
  const heroBikeImgRef = useRef(null)
  const heroScrollRef = useRef(0)
  const andesScrollRef = useRef(0)
  const newsBodyRef = useRef(null)

  const [heroIdx, setHeroIdx] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [newsIdx, setNewsIdx] = useState(0)

  const visibleModels = getModelsByCategory(selectedCategory)
  const activeNews = NEWS_ITEMS[newsIdx]
  const activeHero = HERO_FLAGSHIPS[heroIdx]

  // Kinetic hero bike swap when user selects another flagship
  const selectHero = (idx) => {
    if (idx === heroIdx) return
    const img = heroBikeImgRef.current
    if (!img || prefersReducedMotion()) {
      setHeroIdx(idx)
      return
    }
    gsap.to(img, {
      opacity: 0,
      x: -28,
      scale: 0.94,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        setHeroIdx(idx)
        gsap.fromTo(
          img,
          { opacity: 0, x: 36, scale: 0.94 },
          { opacity: 1, x: 0, scale: 1, duration: 0.48, ease: 'power3.out' }
        )
      },
    })
  }

  // Smooth news carousel transition
  const switchNews = (delta) => {
    const el = newsBodyRef.current
    const next = (newsIdx + delta + NEWS_ITEMS.length) % NEWS_ITEMS.length
    if (!el || prefersReducedMotion()) {
      setNewsIdx(next)
      return
    }
    gsap.to(el, {
      opacity: 0,
      x: delta > 0 ? -18 : 18,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        setNewsIdx(next)
        gsap.fromTo(
          el,
          { opacity: 0, x: delta > 0 ? 18 : -18 },
          { opacity: 1, x: 0, duration: 0.34, ease: 'power3.out' }
        )
      },
    })
  }

  // Pointer-reactive 3D parallax on hero bike (desktop fine pointers only)
  useEffect(() => {
    const wrap = heroBikeWrapRef.current
    if (!wrap || prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
      return undefined
    }

    const qx = gsap.quickTo(wrap, 'x', { duration: 0.6, ease: 'power3.out' })
    const qy = gsap.quickTo(wrap, 'y', { duration: 0.6, ease: 'power3.out' })
    const qr = gsap.quickTo(wrap, 'rotateY', { duration: 0.7, ease: 'power3.out' })

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      qx(nx * -18)
      qy(ny * -10)
      qr(nx * 5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // 3D tilt card handler (skipped on touch / coarse pointers)
  const handleCardMove = (e) => {
    if (e.pointerType === 'touch' || prefersReducedMotion()) return
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 8
    const ry = (px - 0.5) * 9
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const handleCardLeave = (e) => {
    const card = e.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  // Main GSAP ScrollTrigger choreography
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const ctx = gsap.context(() => {
      initMaskedReveals(root)

      if (prefersReducedMotion()) return

      // Hero entrance timeline
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.08,
        clearProps: 'transform',
      })

      // Hero ScrollTrigger coupling to Three.js camera
      ScrollTrigger.create({
        trigger: '.hero-stage',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          heroScrollRef.current = self.progress
        },
      })

      // Andes WebGL terrain scroll coupling
      ScrollTrigger.create({
        trigger: '.andes-band',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          andesScrollRef.current = self.progress
        },
      })

      // Executive metrics count-up
      gsap.utils.toArray('.metric-num').forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const prefix = el.dataset.prefix || ''
        const suffix = el.dataset.suffix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`
          },
        })
      })

      // Rally full-bleed scrubbed parallax
      gsap.fromTo(
        '.adventure-band__img',
        { yPercent: -10, scale: 1.14 },
        {
          yPercent: 10,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: '.adventure-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Bento staggered entrance
      gsap.from('.bento-tile', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 84%',
          once: true,
        },
      })

      // Bento bike subtle scroll parallax
      gsap.fromTo(
        '.bento-tile__bike',
        { y: 24, x: 12 },
        {
          y: -18,
          x: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.bento-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, rootRef)

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => {
      clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])

  return (
    <div ref={rootRef}>
      {/* Chapter 1: Three.js Cinematic Studio Hero */}
      <section className="hero-stage">
        <HeroWebGLCanvas scrollProgressRef={heroScrollRef} />
        <div className="hero-stage__vignette" aria-hidden="true" />

        <div className="wrap hero-stage__inner">
          <div className="hero-stage__grid">
            {/* Left: Pointer-reactive studio motorcycle */}
            <div className="hero-stage__visual" ref={heroBikeWrapRef}>
              <div className="hero-stage__ring" aria-hidden="true" />
              <img
                ref={heroBikeImgRef}
                src={activeHero.image}
                alt={`Hero ${activeHero.name}`}
                className="hero-stage__bike"
                style={{ '--bike-scale': activeHero.visualScale || 1 }}
                fetchPriority="high"
              />
              <div className="hero-stage__spec tabular hero-stagger">
                <div>
                  <span>Motor</span>
                  <strong>{activeHero.displacement}</strong>
                </div>
                <div>
                  <span>Potencia</span>
                  <strong>{activeHero.power}</strong>
                </div>
                <div>
                  <span>Contado</span>
                  <strong>{activeHero.price}</strong>
                </div>
              </div>
            </div>

            {/* Right (Mirror axis): Monumental Saira Condensed Display */}
            <div className="hero-stage__copy">
              <span className="hero-stage__badge hero-stagger">{activeHero.category}</span>
              <h1 className="hero-stage__title hero-stagger">Hero Ecuador</h1>
              <p className="hero-stage__lead hero-stagger">
                Ingeniería de rally, tecnología de 4 válvulas y 5 años o 60,000 km de garantía oficial en todo el país.
              </p>
              <div className="hero-stage__actions hero-stagger">
                <Link to="/modelos" className="btn btn--primary">
                  Explorar gama oficial
                </Link>
                <a
                  href={HUNK_FLAGSHIP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline-dark"
                >
                  Experiencia Hunk 360°
                </a>
              </div>
            </div>
          </div>

          {/* Bottom interactive flagship switcher + telemetry bar */}
          <div className="hero-stage__dock hero-stagger">
            <div className="hero-switcher" role="tablist" aria-label="Modelos destacados">
              {HERO_FLAGSHIPS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={heroIdx === i}
                  className={'hero-switcher__btn' + (heroIdx === i ? ' is-active' : '')}
                  onClick={() => selectHero(i)}
                >
                  <span>{item.name}</span>
                  <strong className="tabular">{item.price}</strong>
                </button>
              ))}
            </div>
            <div className="hero-stage__telemetry tabular">
              <span>{MODELS.length} modelos oficiales</span>
              <span>54 puntos en Ecuador</span>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Pinned 4-Act Scroll-Scrubbed Storytelling */}
      <ScrollShowcase onOpenQuote={onOpenQuote} />

      {/* Chapter 3: Interactive 3D Showroom Catalog */}
      <section className="lineup-band section-block" id="gama">
        <div className="wrap">
          <div className="lineup-band__head">
            <div>
              <h2 className="section-heading masked-reveal" data-masked-reveal>
                Sin importar cuál sea el reto, hay una Hero a tu medida
              </h2>
              <p className="section-sub">
                Compara los {MODELS.length} modelos oficiales disponibles en Ecuador por categoría y precio de contado.
              </p>
            </div>
            <div className="segmented" role="tablist" aria-label="Filtrar motocicletas por categoría">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={'segmented__item' + (selectedCategory === cat.id ? ' is-active' : '')}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="models-grid">
            {visibleModels.map((model) => (
              <article
                className="model-card model-card--tilt"
                key={model.id}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className="model-card__sheen" aria-hidden="true" />
                <div className="model-card__media">
                  <img
                    src={model.image}
                    alt={`Hero ${model.name}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="model-card__cat">{model.categoryLabel}</span>
                <h3 className="model-card__name">{model.name}</h3>
                <p className="model-card__meta">
                  {model.displacement} · {model.power}
                </p>
                <div className="model-card__foot">
                  <span className="model-card__price">{model.priceFormatted}</span>
                  {model.externalShowcaseUrl ? (
                    <a
                      href={model.externalShowcaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Ver 360°
                    </a>
                  ) : (
                    <Link to={`/${model.category}/${model.slug}`} className="text-link">
                      Conoce más
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 4: Three.js Andes Topographic Terrain & Executive Scale Metrics */}
      <section className="andes-band">
        <AndesTerrainCanvas scrollProgressRef={andesScrollRef} />
        <div className="andes-band__scrim" aria-hidden="true" />
        <div className="wrap andes-band__inner">
          <h2 className="andes-band__title masked-reveal" data-masked-reveal>
            Respaldo global. Presencia en todo el Ecuador.
          </h2>
          <div className="andes-metrics" aria-label="Indicadores Hero MotoCorp Ecuador">
            {EXECUTIVE_METRICS.map((item) => (
              <div className="andes-metric" key={item.title}>
                <div
                  className="andes-metric__value metric-num tabular"
                  data-target={item.target}
                  data-prefix={item.prefix}
                  data-suffix={item.suffix}
                >
                  {`${item.prefix}${item.target}${item.suffix}`}
                </div>
                <div className="andes-metric__title">{item.title}</div>
                <p className="andes-metric__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 5: Scrubbed Parallax Rally Full-Bleed Cinema */}
      <section className="adventure-band">
        <img
          src="/media/rally-abudhabi.jpg"
          alt="Hero MotoSports Team Rally en competencia"
          className="adventure-band__img"
          loading="lazy"
          decoding="async"
        />
        <div className="adventure-band__scrim" aria-hidden="true" />
        <div className="wrap adventure-band__inner">
          <h2 className="masked-reveal" data-masked-reveal>
            Ingeniería probada en el rally mundial
          </h2>
          <p>
            La resistencia térmica y ciclística de Hero MotoSports se traslada directamente a las Xpulse 200 4V y Xpulse 200 Pro 4V para las rutas del Ecuador.
          </p>
          <Link to="/doble-proposito" className="btn btn--outline-dark">
            Explorar doble propósito
          </Link>
        </div>
      </section>

      {/* Chapter 6: Editorial News Carousel */}
      <section className="news-band section-block">
        <div className="wrap">
          <div className="news-band__grid">
            <div className="news-band__lead">
              <h2 className="masked-reveal" data-masked-reveal>Noticias y rally</h2>
              <p>
                Resultados de Hero MotoSports Team Rally, lanzamientos y guías prácticas para cuidar tu motocicleta.
              </p>
              <div style={{ marginTop: '1.25rem' }}>
                <Link to="/noticias" className="text-link">
                  Ver todas las noticias
                </Link>
              </div>
            </div>

            <article className="news-band__item" ref={newsBodyRef}>
              <div>
                <div className="news-band__meta">
                  {activeNews.category} · {activeNews.date}
                </div>
                <h3>{activeNews.title}</h3>
                <p>{activeNews.excerpt}</p>
                <div className="news-band__controls">
                  <Link to="/noticias" className="text-link">
                    Leer noticia
                  </Link>
                  <div className="news-band__arrows">
                    <button
                      type="button"
                      className="arrow-btn"
                      onClick={() => switchNews(-1)}
                      aria-label="Noticia anterior"
                    >
                      <IconChevronLeft />
                    </button>
                    <button
                      type="button"
                      className="arrow-btn"
                      onClick={() => switchNews(1)}
                      aria-label="Siguiente noticia"
                    >
                      <IconChevronRight />
                    </button>
                  </div>
                </div>
              </div>
              <img
                src={activeNews.image}
                alt={activeNews.title}
                className="news-band__thumb"
                loading="lazy"
                decoding="async"
              />
            </article>
          </div>
        </div>
      </section>

      {/* Chapter 7: Asymmetric 58/42 Ecosystem Bento Trio */}
      <section className="bento-band">
        <div className="wrap">
          <div className="bento-grid">
            <div className="bento-tile bento-tile--tall">
              <div>
                <h3>{ECOSYSTEM_CARDS.testRide.title}</h3>
                <p>{ECOSYSTEM_CARDS.testRide.desc}</p>
                <button
                  type="button"
                  className="btn btn--primary bento-tile__cta"
                  onClick={() => onOpenQuote('')}
                >
                  {ECOSYSTEM_CARDS.testRide.cta}
                </button>
              </div>
              <img
                src="/media/hunk125r-profile.png"
                alt="Hero Hunk 125R perfil"
                className="bento-tile__bike"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="bento-stack">
              <div className="bento-tile bento-tile--dark">
                <div>
                  <h3>{ECOSYSTEM_CARDS.dealers.title}</h3>
                  <p>{ECOSYSTEM_CARDS.dealers.desc}</p>
                </div>
                <Link to={ECOSYSTEM_CARDS.dealers.href} className="btn btn--outline-dark bento-tile__cta">
                  {ECOSYSTEM_CARDS.dealers.cta}
                </Link>
              </div>

              <div className="bento-tile bento-tile--light">
                <div>
                  <h3>{ECOSYSTEM_CARDS.warranty.title}</h3>
                  <p>{ECOSYSTEM_CARDS.warranty.desc}</p>
                </div>
                <Link to={ECOSYSTEM_CARDS.warranty.href} className="btn btn--outline bento-tile__cta">
                  {ECOSYSTEM_CARDS.warranty.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
