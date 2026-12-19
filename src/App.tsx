import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import BayBowWindows from './pages/BayBowWindows'
import CasementWindows from './pages/CasementWindows'
import Contact from './pages/Contact'
import { isRoute, type Route } from './site'

const views: Record<Route, typeof Home> = {
  '/': Home,
  '/about': About,
  '/bay-bow-windows': BayBowWindows,
  '/casement-windows': CasementWindows,
  '/contact': Contact,
}

function NotFound() {
  return <section className="wrap section">
    <p className="eyebrow">Error 404</p>
    <h1>We couldn’t find that page.</h1>
    <a className="button" href="/">Back to the homepage</a>
  </section>
}

export default function App({ path }: { path: string }) {
  const Page = isRoute(path) ? views[path] : NotFound
  return <>
    <Header path={path} />
    <main id="main" tabIndex={-1}><Page /></main>
    <Footer path={path} />
  </>
}
