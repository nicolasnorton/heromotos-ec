import { useEffect, useState } from 'react'
import {
  CONTACT,
  MAINTENANCE_SCHEDULE,
  PREVENTIVE_STEPS,
  WARRANTY_EXCLUSIONS,
  WARRANTY_STEPS,
} from '../data/content.js'
import { MODELS } from '../data/models.js'
import './Pages.css'

export default function WarrantyPage({ initialTab = 'politica' }) {
  const [tab, setTab] = useState(initialTab)
  const [activated, setActivated] = useState(false)
  const [form, setForm] = useState({ name: '', plate: '', model: MODELS[0].name, phone: '', email: '' })

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  const submitActivation = (e) => {
    e.preventDefault()
    setActivated(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="page-hero__row">
            <div>
              <h1>Garantía y posventa</h1>
              <p>
                Tu motocicleta Hero cuenta con 5 años o 60,000 km de garantía oficial en Ecuador.
              </p>
            </div>
            <div className="segmented" role="tablist" aria-label="Secciones de garantía">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'politica'}
                className={'segmented__item' + (tab === 'politica' ? ' is-active' : '')}
                onClick={() => setTab('politica')}
              >
                Política
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'mantenimiento'}
                className={'segmented__item' + (tab === 'mantenimiento' ? ' is-active' : '')}
                onClick={() => setTab('mantenimiento')}
              >
                Mantenimiento
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'activar'}
                className={'segmented__item' + (tab === 'activar' ? ' is-active' : '')}
                onClick={() => setTab('activar')}
              >
                Activar garantía
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          {tab === 'politica' && (
            <>
              <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>
                Cómo funciona la reclamación
              </h2>
              <div className="steps-grid">
                {WARRANTY_STEPS.map((s) => (
                  <div className="step-card" key={s.step}>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="section-heading" style={{ marginTop: '3.5rem', marginBottom: '1rem' }}>
                Limitaciones y exclusiones principales
              </h2>
              <ul className="detail-list">
                {WARRANTY_EXCLUSIONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {tab === 'mantenimiento' && (
            <>
              <h2 className="section-heading" style={{ marginBottom: '0.75rem' }}>
                Intervalos del plan oficial
              </h2>
              <p className="section-sub" style={{ marginBottom: '1.5rem' }}>
                El servicio se cumple por tiempo o kilometraje, lo que ocurra primero (tolerancia de más o menos 500 km).
              </p>
              <div className="table-wrap" style={{ marginBottom: '3rem' }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th>Revisión</th>
                      <th>Tiempo desde la compra</th>
                      <th>Kilometraje</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MAINTENANCE_SCHEDULE.map((row) => (
                      <tr key={row.service}>
                        <td><strong>{row.service}</strong></td>
                        <td>{row.months}</td>
                        <td className="tabular">{row.km}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>
                Los 12 pasos del servicio preventivo
              </h2>
              <ol className="checklist-grid">
                {PREVENTIVE_STEPS.map((step, i) => (
                  <li key={step}>
                    <span className="checklist-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </>
          )}

          {tab === 'activar' && (
            <div className="form-panel">
              {activated ? (
                <div className="notice-ok">
                  <h3>Solicitud preparada</h3>
                  <p style={{ marginTop: '0.5rem' }}>
                    Confirmamos los datos de <strong>{form.model}</strong> (placa / chasis: <strong>{form.plate}</strong>). Envía la solicitud por WhatsApp de servicio al cliente para validación final.
                  </p>
                  <div style={{ marginTop: '1rem' }}>
                    <a
                      className="btn btn--primary"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://api.whatsapp.com/send?phone=${CONTACT.customerServiceWhatsApp}&text=${encodeURIComponent(
                        `Hola Hero Ecuador, deseo activar mi garantía. Propietario: ${form.name}. Modelo: ${form.model}. Chasis/Placa: ${form.plate}. Teléfono: ${form.phone}. Correo: ${form.email}.`,
                      )}`}
                    >
                      Enviar por WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form className="form-grid" onSubmit={submitActivation}>
                  <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Activa tu garantía</h2>
                  <p style={{ color: 'var(--ink-body)', fontSize: 'var(--text-sm)', marginBottom: '0.5rem' }}>
                    Completa los datos de tu motocicleta para registrar tu cobertura oficial con {CONTACT.distributor}.
                  </p>
                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="w-name">Nombre completo</label>
                      <input id="w-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="field">
                      <label htmlFor="w-plate">Número de chasis o placa</label>
                      <input id="w-plate" required value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value })} />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="w-model">Modelo</label>
                    <select id="w-model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })}>
                      {MODELS.map((m) => (
                        <option key={m.id} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="w-phone">Teléfono / WhatsApp</label>
                      <input id="w-phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <div className="field">
                      <label htmlFor="w-email">Correo electrónico</label>
                      <input id="w-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
                    Registrar garantía
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
