import { useState } from 'react'
import { Link } from '../components/Router.jsx'
import { IconChevronLeft, IconChevronRight } from '../components/Icons.jsx'
import { CATEGORIES, HUNK_FLAGSHIP_URL, MODELS, getModelsByCategory } from '../data/models.js'
import { ECOSYSTEM_CARDS, NEWS_ITEMS, RESPALDO_STATS } from '../data/content.js'
import './HomePage.css'

export default function HomePage({ onOpenQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [newsIdx, setNewsIdx] = useState(0)

  const visibleModels = getModelsByCategory(selectedCategory)
  const activeNews = NEWS_ITEMS[newsIdx]

  const prevNews = () => setNewsIdx((i) => (i - 1 + NEWS_ITEMS.length) % NEWS_ITEMS.length)
  const nextNews = () => setNewsIdx((i) => (i + 1) % NEWS_ITEMS.length)

  return (
    <>
      {/* Band 1: Dark studio hero with mirrored display alignment */}
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden="true">
          <img src="/media/cat-doble.jpg" alt="" fetchPriority="high" />
          <div className="home-hero__scrim" />
        </div>
        <div className="wrap home-hero__inner">
          <div className="home-hero__content">
            <h1 className="home-hero__title">Hero Ecuador</h1>
            <p className="home-hero__copy">
              Motocicletas urbanas, doble propósito, scooter y trabajo con 5 años o 60,000 km de garantía oficial.
            </p>
            <div className="home-hero__action">
              <Link to="/modelos" className="btn btn--primary">
                Explorar gama oficial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Hunk 160R 4V Flagship takeover (links to dedicated ora.nicolasnorton.workers.dev) */}
      <section className="flagship-band section-block">
        <div className="wrap">
          <div className="flagship-band__grid">
            <div className="flagship-band__visual">
              <img
                src="/official/Hunk160R-4VPro_verdeNeon.png"
                alt="Hero Hunk 160R 4V en estudio oscuro"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="flagship-band__copy">
              <h2>Hunk 160R 4V</h2>
              <p>
                Naked urbana de 163.24 cc con motor de 4 válvulas, refrigeración por aceite, horquilla invertida KYB y frenos ABS monocanal. Explora su experiencia interactiva completa en 360°.
              </p>
              <div className="flagship-band__price">$3,671 de contado</div>
              <div className="flagship-band__actions">
                <a
                  href={HUNK_FLAGSHIP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  Abrir experiencia 360°
                </a>
                <Link to="/urbanas/hunk-160r-4v" className="text-link">
                  Ver ficha resumida
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Complete lineup + 4-column hairline Respaldo strip */}
      <section className="lineup-band section-block" id="gama">
        <div className="wrap">
          <div className="lineup-band__head">
            <div>
              <h2 className="section-heading">Sin importar cuál sea el reto, hay una Hero a tu medida</h2>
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
              <article className="model-card" key={model.id}>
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

          <div className="respaldo-strip" aria-label="Respaldo Hero MotoCorp">
            {RESPALDO_STATS.map((item) => (
              <div className="respaldo-item" key={item.title}>
                <div className="respaldo-item__value">{item.value}</div>
                <div className="respaldo-item__title">{item.title}</div>
                <p className="respaldo-item__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Full-bleed Xpulse Rally adventure band */}
      <section className="adventure-band">
        <img
          src="/media/rally-abudhabi.jpg"
          alt="Hero MotoSports Team Rally en competencia"
          loading="lazy"
          decoding="async"
        />
        <div className="adventure-band__scrim" aria-hidden="true" />
        <div className="wrap adventure-band__inner">
          <h2>Ingeniería probada en el rally mundial</h2>
          <p>
            La resistencia térmica y ciclística de Hero MotoSports se traslada directamente a las Xpulse 200 4V y Xpulse 200 Pro 4V para las rutas del Ecuador.
          </p>
          <Link to="/doble-proposito" className="btn btn--outline-dark">
            Explorar doble propósito
          </Link>
        </div>
      </section>

      {/* Band 5: Two-column hairline Noticias editorial band */}
      <section className="news-band section-block">
        <div className="wrap">
          <div className="news-band__grid">
            <div className="news-band__lead">
              <h2>Noticias y rally</h2>
              <p>
                Resultados de Hero MotoSports Team Rally, lanzamientos y guías prácticas para cuidar tu motocicleta.
              </p>
              <div style={{ marginTop: '1.25rem' }}>
                <Link to="/noticias" className="text-link">
                  Ver todas las noticias
                </Link>
              </div>
            </div>

            <article className="news-band__item">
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
                      onClick={prevNews}
                      aria-label="Noticia anterior"
                    >
                      <IconChevronLeft />
                    </button>
                    <button
                      type="button"
                      className="arrow-btn"
                      onClick={nextNews}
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

      {/* Band 6: Asymmetric 58/42 Bento Trio */}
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
    </>
  )
}
