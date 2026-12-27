import { Link } from './Router.jsx'
import { HUNK_FLAGSHIP_URL } from '../data/models.js'
import { CONTACT } from '../data/content.js'
import './Footer.css'

export default function Footer({ onOpenQuote }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__lead">
            <h2>Listo para rodar en Ecuador</h2>
            <p>
              Cotiza tu motocicleta Hero, agenda un test ride o contáctanos por WhatsApp para
              servicio al cliente ({CONTACT.customerServiceDisplay}) y repuestos genuinos.
            </p>
            <button type="button" className="btn btn--primary" onClick={() => onOpenQuote('')}>
              Cotizar o agendar Test Ride
            </button>
          </div>

          <div className="site-footer__cols">
            <div>
              <h3>Modelos</h3>
              <ul>
                <li><Link to="/modelos">Ver todos</Link></li>
                <li><a href={HUNK_FLAGSHIP_URL} target="_blank" rel="noreferrer">Hunk 160R 4V</a></li>
                <li><Link to="/urbanas">Urbanas</Link></li>
                <li><Link to="/doble-proposito">Doble Propósito</Link></li>
                <li><Link to="/scooter">Scooter</Link></li>
                <li><Link to="/trabajo">Trabajo</Link></li>
              </ul>
            </div>
            <div>
              <h3>Posventa y Red</h3>
              <ul>
                <li><Link to="/tiendas-y-talleres">Tiendas y talleres (54)</Link></li>
                <li><Link to="/politica-de-garantias">Garantía 5 años</Link></li>
                <li><Link to="/plan-de-mantenimiento">Plan de mantenimiento</Link></li>
                <li><Link to="/activa-tu-garantia">Activa tu garantía</Link></li>
                <li>
                  <a
                    href={`https://api.whatsapp.com/send?phone=${CONTACT.partsWhatsApp}&text=Hola,%20me%20interesa%20cotizar%20repuestos%20Hero%20Ecuador`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repuestos por WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Descubre Hero</h3>
              <ul>
                <li><Link to="/noticias">Noticias</Link></li>
                <li><Link to="/tips-moteros">Tips moteros</Link></li>
                <li><Link to="/quiero-tener-una-tienda-hero">Ser distribuidor</Link></li>
                <li><Link to="/quiero-trabajar-en-hero">Trabaja en Hero</Link></li>
                <li><Link to="/contacto">Contacto</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__social">
            <a
              href={`https://api.whatsapp.com/send?phone=${CONTACT.customerServiceWhatsApp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>{CONTACT.phone}</a>
            <a href="https://heromotos.com.ec/" target="_blank" rel="noreferrer">
              heromotos.com.ec
            </a>
          </div>
          <span>© 2026 Hero MotoCorp Ecuador. Distribuidor oficial {CONTACT.distributor}</span>
        </div>
      </div>
    </footer>
  )
}
