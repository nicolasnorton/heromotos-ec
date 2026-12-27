import { useEffect, useState } from 'react'
import { Link } from '../components/Router.jsx'
import { CATEGORIES, getModelsByCategory } from '../data/models.js'
import './HomePage.css'
import './Pages.css'

export default function CatalogPage({ initialCategory = 'all', onOpenQuote }) {
  const [category, setCategory] = useState(initialCategory)

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  const activeCat = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0]
  const models = getModelsByCategory(category)

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="page-hero__row">
            <div>
              <h1>{category === 'all' ? 'Todos los modelos' : activeCat.label}</h1>
              <p>
                {activeCat.tagline || 'Explora las motocicletas Hero disponibles en Ecuador con respaldo y garantía oficial.'}
              </p>
            </div>
            <div className="segmented" role="tablist" aria-label="Categorías">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={category === c.id}
                  className={'segmented__item' + (category === c.id ? ' is-active' : '')}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          <div className="models-grid">
            {models.map((model) => (
              <article className="model-card" key={model.id}>
                <div className="model-card__media">
                  <img src={model.image} alt={`Hero ${model.name}`} loading="lazy" decoding="async" />
                </div>
                <span className="model-card__cat">{model.categoryLabel}</span>
                <h2 className="model-card__name">{model.name}</h2>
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
                      Ver detalles
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>Comparativa rápida</h2>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Categoría</th>
                  <th>Cilindraje</th>
                  <th>Potencia</th>
                  <th>Transmisión</th>
                  <th>Precio contado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.id}>
                    <td><strong>{m.name}</strong></td>
                    <td>{m.categoryLabel}</td>
                    <td className="tabular">{m.displacement}</td>
                    <td className="tabular">{m.power}</td>
                    <td>{m.transmission}</td>
                    <td className="tabular"><strong>{m.priceFormatted}</strong></td>
                    <td>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => onOpenQuote(m.name)}
                      >
                        Cotizar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
