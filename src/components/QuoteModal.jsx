import { useEffect, useState } from 'react'
import { MODELS } from '../data/models.js'
import { CONTACT } from '../data/content.js'
import { IconClose } from './Icons.jsx'
import './QuoteModal.css'

const CITIES = [
  'Quito',
  'Guayaquil',
  'Cuenca',
  'Santo Domingo',
  'Ambato',
  'Manta',
  'Portoviejo',
  'Machala',
  'Loja',
  'Ibarra',
  'Babahoyo',
  'Quevedo',
  'Otra ciudad',
]

export default function QuoteModal({ open, initialModel = '', onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('Quito')
  const [model, setModel] = useState(initialModel || MODELS[0].name)
  const [mode, setMode] = useState('Cotización de contado')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (initialModel) setModel(initialModel)
  }, [initialModel])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const whatsappText = encodeURIComponent(
    `Hola Hero Ecuador, soy ${name || 'cliente'}. Deseo ${mode} para el modelo ${model} en ${city}. Teléfono: ${phone}. Correo: ${email}.`,
  )
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${CONTACT.testRideWhatsApp}&text=${whatsappText}`

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleResetClose = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Cotizar motocicleta Hero">
      <div className="modal-card">
        <button
          type="button"
          className="modal-card__close"
          onClick={handleResetClose}
          aria-label="Cerrar ventana"
        >
          <IconClose />
        </button>

        {submitted ? (
          <div className="modal-success">
            <h2>Solicitud lista</h2>
            <p>
              Registramos tus datos para <strong>{model}</strong> en <strong>{city}</strong>.
              Continúa por WhatsApp para recibir atención inmediata de un asesor oficial.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              Enviar por WhatsApp
            </a>
            <button type="button" className="btn btn--outline" onClick={handleResetClose}>
              Volver al sitio
            </button>
          </div>
        ) : (
          <>
            <h2>Cotizar o agendar Test Ride</h2>
            <p className="modal-card__desc">
              Elige tu modelo Hero y te conectamos con un asesor oficial en Ecuador.
            </p>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="q-model">Modelo</label>
                <select id="q-model" value={model} onChange={(e) => setModel(e.target.value)}>
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name} ({m.priceFormatted})
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-form__row">
                <div className="field">
                  <label htmlFor="q-name">Nombre y apellido</label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="field">
                  <label htmlFor="q-phone">WhatsApp o teléfono</label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="099 123 4567"
                  />
                </div>
              </div>
              <div className="modal-form__row">
                <div className="field">
                  <label htmlFor="q-email">Correo electrónico</label>
                  <input
                    id="q-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="q-city">Ciudad</label>
                  <select id="q-city" value={city} onChange={(e) => setCity(e.target.value)}>
                    {CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="q-mode">Tipo de solicitud</label>
                <select id="q-mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option>Cotización de contado</option>
                  <option>Cotización con financiamiento</option>
                  <option>Agendar Test Ride</option>
                  <option>Consulta de repuestos</option>
                </select>
              </div>
              <button type="submit" className="btn btn--primary">
                Continuar a WhatsApp
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
