import { Link } from '../components/Router.jsx'
import { MODELS, getModelBySlug } from '../data/models.js'
import './HomePage.css'
import './Pages.css'

export default function ModelDetailPage({ category, slug, onOpenQuote }) {
  const model = getModelBySlug(category, slug)

  if (!model) {
    return (
      <section className="page-hero">
        <div className="wrap">
          <h1>Modelo no encontrado</h1>
          <p>Revisa nuestro catálogo oficial completo en Ecuador.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/modelos" className="btn btn--primary">Ver todos los modelos</Link>
          </div>
        </div>
      </section>
    )
  }

  const related = MODELS.filter((m) => m.id !== model.id).slice(0, 4)

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>{model.name}</h1>
          <p>{model.tagline}</p>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          <div className="detail-grid">
            <div className="detail-visual">
              <img src={model.imageAlt || model.image} alt={`Hero ${model.name}`} />
            </div>

            <div>
              <p>{model.description}</p>
              <div className="detail-price">{model.priceFormatted} de contado</div>

              <div className="detail-actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onOpenQuote(model.name)}
                >
                  Cotizar o Test Ride
                </button>
                {model.externalShowcaseUrl && (
                  <a
                    href={model.externalShowcaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--outline"
                  >
                    Abrir experiencia 360°
                  </a>
                )}
              </div>

              <ul className="detail-list">
                {model.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {model.pdfs.length > 0 && (
                <div className="pdf-links">
                  {model.pdfs.map((pdf) => (
                    <a
                      key={pdf.url}
                      href={pdf.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      {pdf.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>
            Especificaciones técnicas
          </h2>
          <div className="table-wrap">
            <table className="spec-table">
              <tbody>
                {Object.entries(model.specs).map(([k, v]) => (
                  <tr key={k}>
                    <th style={{ width: '32%' }}>{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>Otros modelos</h2>
          <div className="models-grid">
            {related.map((m) => (
              <article className="model-card" key={m.id}>
                <div className="model-card__media">
                  <img src={m.image} alt={`Hero ${m.name}`} loading="lazy" decoding="async" />
                </div>
                <span className="model-card__cat">{m.categoryLabel}</span>
                <h3 className="model-card__name">{m.name}</h3>
                <p className="model-card__meta">{m.displacement}</p>
                <div className="model-card__foot">
                  <span className="model-card__price">{m.priceFormatted}</span>
                  <Link to={`/${m.category}/${m.slug}`} className="text-link">Ver</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
