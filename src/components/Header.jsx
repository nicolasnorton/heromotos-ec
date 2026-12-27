import { useEffect, useState } from 'react'
import { Link, useRoute } from './Router.jsx'
import { IconClose, IconMenu, IconMoon, IconSun } from './Icons.jsx'
import { HUNK_FLAGSHIP_URL } from '../data/models.js'
import { CONTACT } from '../data/content.js'
import './Header.css'

export default function Header({ theme, onToggleTheme, onOpenQuote }) {
  const { path } = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isHeroDark = path === '/' && !scrolled
  const useLightLogo = theme === 'dark' || isHeroDark
  const logoSrc = useLightLogo ? '/official/hero-logo.png' : '/official/hero-logo-light.png'
  const logoSrcSet =
    useLightLogo ? '/official/hero-logo@2x.png 2x' : '/official/hero-logo-light@2x.png 2x'

  return (
    <>
      <header
        className={
          'site-header' +
          (scrolled ? ' is-scrolled' : '') +
          (isHeroDark ? ' site-header--hero-dark' : '')
        }
      >
        <div className="site-header__bar">
          <div className="site-header__left">
            <button
              type="button"
              className="site-header__icon-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú de navegación"
              aria-expanded={menuOpen}
            >
              <IconMenu />
            </button>
            <nav className="site-header__nav" aria-label="Principal">
              <Link
                to="/modelos"
                className={'site-header__link' + (path.startsWith('/modelos') || path === '/urbanas' || path === '/doble-proposito' || path === '/scooter' || path === '/trabajo' ? ' is-active' : '')}
              >
                Modelos
              </Link>
              <Link
                to="/tiendas-y-talleres"
                className={'site-header__link' + (path === '/tiendas-y-talleres' ? ' is-active' : '')}
              >
                Tiendas y talleres
              </Link>
              <Link
                to="/garantia"
                className={'site-header__link' + (path.startsWith('/garantia') || path === '/politica-de-garantias' || path === '/plan-de-mantenimiento' || path === '/activa-tu-garantia' ? ' is-active' : '')}
              >
                Garantía
              </Link>
            </nav>
          </div>

          <Link to="/" className="site-header__brand" aria-label="Hero MotoCorp Ecuador Inicio">
            <img src={logoSrc} srcSet={logoSrcSet} alt="Hero MotoCorp" width="78" height="26" />
          </Link>

          <div className="site-header__right">
            <button
              type="button"
              className="site-header__icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
            </button>
            <button type="button" className="site-header__cta" onClick={() => onOpenQuote('')}>
              Cotizar
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menú Hero Ecuador">
          <div className="drawer__top">
            <Link to="/" className="site-header__brand" onClick={() => setMenuOpen(false)}>
              <img src={logoSrc} srcSet={logoSrcSet} alt="Hero MotoCorp" width="78" height="26" />
            </Link>
            <button
              type="button"
              className="site-header__icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
            >
              <IconClose />
            </button>
          </div>

          <div className="drawer__body">
            <nav className="drawer__primary" aria-label="Secciones principales">
              <Link to="/modelos" className="drawer__big-link" onClick={() => setMenuOpen(false)}>
                Todos los modelos
              </Link>
              <a
                href={HUNK_FLAGSHIP_URL}
                target="_blank"
                rel="noreferrer"
                className="drawer__big-link"
                onClick={() => setMenuOpen(false)}
              >
                Hunk 160R 4V (360°)
              </a>
              <Link
                to="/tiendas-y-talleres"
                className="drawer__big-link"
                onClick={() => setMenuOpen(false)}
              >
                Tiendas y talleres
              </Link>
              <Link to="/garantia" className="drawer__big-link" onClick={() => setMenuOpen(false)}>
                Garantía y servicio
              </Link>
              <Link to="/noticias" className="drawer__big-link" onClick={() => setMenuOpen(false)}>
                Noticias y tips
              </Link>
            </nav>

            <div className="drawer__groups">
              <div className="drawer__group">
                <h3>Categorías</h3>
                <ul>
                  <li><Link to="/urbanas" onClick={() => setMenuOpen(false)}>Urbanas</Link></li>
                  <li><Link to="/doble-proposito" onClick={() => setMenuOpen(false)}>Doble Propósito</Link></li>
                  <li><Link to="/scooter" onClick={() => setMenuOpen(false)}>Scooter</Link></li>
                  <li><Link to="/trabajo" onClick={() => setMenuOpen(false)}>Trabajo</Link></li>
                </ul>
              </div>
              <div className="drawer__group">
                <h3>Posventa</h3>
                <ul>
                  <li><Link to="/politica-de-garantias" onClick={() => setMenuOpen(false)}>Política de garantías</Link></li>
                  <li><Link to="/plan-de-mantenimiento" onClick={() => setMenuOpen(false)}>Plan de mantenimiento</Link></li>
                  <li><Link to="/activa-tu-garantia" onClick={() => setMenuOpen(false)}>Activa tu garantía</Link></li>
                  <li><Link to="/tips-moteros" onClick={() => setMenuOpen(false)}>Tips moteros</Link></li>
                </ul>
              </div>
              <div className="drawer__group">
                <h3>Hero Ecuador</h3>
                <ul>
                  <li><Link to="/quiero-tener-una-tienda-hero" onClick={() => setMenuOpen(false)}>Ser distribuidor Hero</Link></li>
                  <li><Link to="/quiero-trabajar-en-hero" onClick={() => setMenuOpen(false)}>Trabaja con nosotros</Link></li>
                  <li><Link to="/contacto" onClick={() => setMenuOpen(false)}>Contacto y repuestos</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="drawer__foot">
            <span>Distribuidor oficial: {CONTACT.distributor}</span>
            <span>Servicio al cliente WhatsApp: {CONTACT.customerServiceDisplay}</span>
          </div>
        </div>
      )}
    </>
  )
}
