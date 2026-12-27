import { useCallback, useEffect, useState } from 'react'
import { RouterProvider, useRoute } from './components/Router.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import QuoteModal from './components/QuoteModal.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ModelDetailPage from './pages/ModelDetailPage.jsx'
import DealersPage from './pages/DealersPage.jsx'
import WarrantyPage from './pages/WarrantyPage.jsx'
import NewsAndTipsPage from './pages/NewsAndTipsPage.jsx'
import AboutContactPage from './pages/AboutContactPage.jsx'

function AppShell() {
  const { path } = useRoute()
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hero_theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch {
      /* ignore */
    }
    return 'light'
  })
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteModel, setQuoteModel] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('hero_theme', theme)
    } catch {
      /* ignore */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', path === '/' || theme === 'dark' ? '#06070A' : '#FFFFFF')
    }
  }, [theme, path])

  const openQuote = useCallback((modelName = '') => {
    setQuoteModel(modelName)
    setQuoteOpen(true)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  let page = <HomePage onOpenQuote={openQuote} />

  const parts = path.split('/').filter(Boolean)
  if (path === '/modelos') {
    page = <CatalogPage initialCategory="all" onOpenQuote={openQuote} />
  } else if (
    ['urbanas', 'doble-proposito', 'scooter', 'trabajo'].includes(parts[0]) &&
    parts.length === 1
  ) {
    page = <CatalogPage initialCategory={parts[0]} onOpenQuote={openQuote} />
  } else if (
    ['urbanas', 'doble-proposito', 'scooter', 'trabajo'].includes(parts[0]) &&
    parts.length === 2
  ) {
    page = <ModelDetailPage category={parts[0]} slug={parts[1]} onOpenQuote={openQuote} />
  } else if (path === '/tiendas-y-talleres') {
    page = <DealersPage />
  } else if (path === '/garantia' || path === '/politica-de-garantias') {
    page = <WarrantyPage initialTab="politica" />
  } else if (path === '/plan-de-mantenimiento') {
    page = <WarrantyPage initialTab="mantenimiento" />
  } else if (path === '/activa-tu-garantia') {
    page = <WarrantyPage initialTab="activar" />
  } else if (path === '/noticias') {
    page = <NewsAndTipsPage initialTab="noticias" />
  } else if (path === '/tips-moteros') {
    page = <NewsAndTipsPage initialTab="tips" />
  } else if (path === '/quiero-tener-una-tienda-hero') {
    page = <AboutContactPage initialTab="distribuidor" />
  } else if (path === '/quiero-trabajar-en-hero') {
    page = <AboutContactPage initialTab="carreras" />
  } else if (path === '/contacto') {
    page = <AboutContactPage initialTab="contacto" />
  }

  return (
    <>
      <SmoothScroll path={path} locked={quoteOpen} />
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenQuote={openQuote} />
      <main>{page}</main>
      <Footer onOpenQuote={openQuote} />
      <QuoteModal
        open={quoteOpen}
        initialModel={quoteModel}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  )
}
