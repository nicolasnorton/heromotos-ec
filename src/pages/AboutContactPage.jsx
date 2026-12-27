import { useEffect, useState } from 'react'
import { CONTACT } from '../data/content.js'
import './Pages.css'

export default function AboutContactPage({ initialTab = 'contacto' }) {
  const [tab, setTab] = useState(initialTab)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', city: '', phone: '', message: '' })

  useEffect(() => {
    setTab(initialTab)
    setSent(false)
  }, [initialTab])

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="page-hero__row">
            <div>
              <h1>
                {tab === 'distribuidor'
                  ? 'Ser distribuidor Hero'
                  : tab === 'carreras'
                    ? 'Trabaja con nosotros'
                    : 'Contacto y repuestos'}
              </h1>
              <p>
                Canales oficiales de {CONTACT.distributor} para clientes, repuestos genuinos y alianzas comerciales en Ecuador.
              </p>
            </div>
            <div className="segmented" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'contacto'}
                className={'segmented__item' + (tab === 'contacto' ? ' is-active' : '')}
                onClick={() => { setTab('contacto'); setSent(false) }}
              >
                Contacto
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'distribuidor'}
                className={'segmented__item' + (tab === 'distribuidor' ? ' is-active' : '')}
                onClick={() => { setTab('distribuidor'); setSent(false) }}
              >
                Distribuidor
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'carreras'}
                className={'segmented__item' + (tab === 'carreras' ? ' is-active' : '')}
                onClick={() => { setTab('carreras'); setSent(false) }}
              >
                Carreras
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          <div className="detail-grid">
            <div className="form-panel">
              {sent ? (
                <div className="notice-ok">
                  <h3>Mensaje listo</h3>
                  <p style={{ marginTop: '0.5rem' }}>
                    Gracias {form.name}. Continúa por WhatsApp para que nuestro equipo atienda tu solicitud de inmediato.
                  </p>
                  <div style={{ marginTop: '1rem' }}>
                    <a
                      className="btn btn--primary"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://api.whatsapp.com/send?phone=${CONTACT.customerServiceWhatsApp}&text=${encodeURIComponent(
                        `Hola Hero Ecuador (${tab}). Soy ${form.name} de ${form.city}. Tel: ${form.phone}. ${form.message}`,
                      )}`}
                    >
                      Enviar por WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form className="form-grid" onSubmit={submit}>
                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="c-name">Nombre completo</label>
                      <input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="field">
                      <label htmlFor="c-city">Ciudad</label>
                      <input id="c-city" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">Teléfono / WhatsApp</label>
                    <input id="c-phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor="c-msg">Mensaje</label>
                    <textarea id="c-msg" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
                    Continuar a WhatsApp
                  </button>
                </form>
              )}
            </div>

            <div>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>Canales directos</h2>
              <ul className="detail-list">
                <li>
                  <strong>Servicio al cliente:</strong>{' '}
                  <a className="text-link" href={`https://api.whatsapp.com/send?phone=${CONTACT.customerServiceWhatsApp}`} target="_blank" rel="noreferrer">
                    {CONTACT.customerServiceDisplay}
                  </a>
                </li>
                <li>
                  <strong>Test Ride y cotizaciones:</strong>{' '}
                  <a className="text-link" href={`https://api.whatsapp.com/send?phone=${CONTACT.testRideWhatsApp}`} target="_blank" rel="noreferrer">
                    {CONTACT.testRideDisplay}
                  </a>
                </li>
                <li>
                  <strong>Repuestos genuinos:</strong>{' '}
                  <a className="text-link" href={`https://api.whatsapp.com/send?phone=${CONTACT.partsWhatsApp}`} target="_blank" rel="noreferrer">
                    {CONTACT.partsDisplay}
                  </a>
                </li>
                <li>
                  <strong>Central telefónica:</strong>{' '}
                  <a className="text-link" href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>
                    {CONTACT.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
