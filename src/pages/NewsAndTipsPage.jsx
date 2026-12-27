import { useEffect, useState } from 'react'
import { NEWS_ITEMS, TIPS_ITEMS } from '../data/content.js'
import './Pages.css'

export default function NewsAndTipsPage({ initialTab = 'noticias' }) {
  const [tab, setTab] = useState(initialTab)
  const [expandedTip, setExpandedTip] = useState(null)

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="page-hero__row">
            <div>
              <h1>{tab === 'noticias' ? 'Noticias' : 'Tips moteros'}</h1>
              <p>
                {tab === 'noticias'
                  ? 'Novedades de Hero MotoSports Team Rally y la marca en Latinoamérica.'
                  : 'Guías prácticas de inspección preventiva y ahorro de combustible.'}
              </p>
            </div>
            <div className="segmented" role="tablist" aria-label="Contenido editorial">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'noticias'}
                className={'segmented__item' + (tab === 'noticias' ? ' is-active' : '')}
                onClick={() => setTab('noticias')}
              >
                Noticias
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'tips'}
                className={'segmented__item' + (tab === 'tips' ? ' is-active' : '')}
                onClick={() => setTab('tips')}
              >
                Tips moteros
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          {tab === 'noticias' ? (
            <div className="articles-grid">
              {NEWS_ITEMS.map((item) => (
                <article className="article-card" key={item.id}>
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                  <span className="article-card__meta">
                    {item.category} · {item.date}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <a href={item.url} target="_blank" rel="noreferrer" className="text-link">
                    Leer artículo original
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="articles-grid">
              {TIPS_ITEMS.map((tip) => {
                const open = expandedTip === tip.id
                return (
                  <article className="article-card" key={tip.id}>
                    <span className="article-card__meta">{tip.category}</span>
                    <h3>{tip.title}</h3>
                    <p>{open ? tip.detail : tip.summary}</p>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setExpandedTip(open ? null : tip.id)}
                      style={{ alignSelf: 'flex-start' }}
                    >
                      {open ? 'Ocultar guía' : 'Leer guía completa'}
                    </button>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
