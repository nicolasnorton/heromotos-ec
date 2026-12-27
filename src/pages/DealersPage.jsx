import { useMemo, useState } from 'react'
import { DEALERS, PROVINCES } from '../data/dealers.js'
import './Pages.css'

const SERVICE_OPTIONS = ['Todos', 'Venta Motos', 'Taller Autorizado', 'Venta de Repuestos']

export default function DealersPage() {
  const [query, setQuery] = useState('')
  const [province, setProvince] = useState('Todas')
  const [service, setService] = useState('Todos')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return DEALERS.filter((d) => {
      if (province !== 'Todas' && d.province !== province) return false
      if (service !== 'Todos' && !d.services.includes(service)) return false
      if (!q) return true
      return (
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.province.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q)
      )
    })
  }, [query, province, service])

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1>Tiendas y talleres</h1>
          <p>
            Encuentra tu distribuidor, taller autorizado o punto de repuestos Hero entre los {DEALERS.length} locales registrados en Ecuador.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="wrap">
          <div className="filter-bar">
            <div className="field">
              <label htmlFor="d-search">Buscar por nombre, ciudad o dirección</label>
              <input
                id="d-search"
                type="search"
                placeholder="Ej: Quito, Guayaquil, Cuenca, Babahoyo..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="d-prov">Provincia / Zona</label>
              <select
                id="d-prov"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
              >
                <option value="Todas">Todas las provincias</option>
                {PROVINCES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="d-service">Servicio</label>
              <select
                id="d-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="dealer-count">
            Mostrando {filtered.length} de {DEALERS.length} puntos autorizados
          </div>

          <div className="dealers-grid">
            {filtered.map((dealer) => (
              <article className="dealer-card" key={dealer.id}>
                <span className="dealer-card__loc">
                  {dealer.city}{dealer.province && dealer.province !== dealer.city ? `, ${dealer.province}` : ''}
                </span>
                <h3>{dealer.name}</h3>
                {dealer.address && <p className="dealer-card__meta">{dealer.address}</p>}
                {dealer.phone && <p className="dealer-card__meta tabular">Tel: {dealer.phone}</p>}
                <p className="dealer-card__meta">{dealer.services.join(' · ')}</p>
                <div className="dealer-card__links">
                  {dealer.mapsUrl && (
                    <a
                      href={dealer.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Cómo llegar
                    </a>
                  )}
                  {dealer.phone && (
                    <a href={`tel:${dealer.phone.replace(/\s+/g, '')}`} className="text-link">
                      Llamar
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
