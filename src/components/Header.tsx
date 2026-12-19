import { Menu, Phone } from 'lucide-react'
import { pages, routes, phone, tel } from '../site'

export function Brand() {
  return <a className="brand" href="/">
    <img src="/images/rj_logo.png" width="183" height="79" alt="R&amp;J" />
    <span>Window Company</span>
  </a>
}

export default function Header({ path }: { path: string }) {
  return <header>
    <a className="skip" href="#main">Skip to content</a>
    <div className="strip">
      <div className="wrap">
        <span>Serving Rockland &amp; Westchester<span className="extended"> counties, NY</span></span>
        <a href={tel(phone)}><Phone size={15} aria-hidden="true" />{phone}</a>
      </div>
    </div>
    <div className="wrap masthead">
      <Brand />
      <button hidden id="toggle" aria-expanded="false" aria-controls="navigation">
        <Menu size={21} aria-hidden="true" /> Menu
      </button>
      <nav id="navigation" aria-label="Main">
        {routes.map(route => <a key={route} href={route}
          aria-current={route === path ? 'page' : undefined}>{pages[route].label}</a>)}
      </nav>
    </div>
  </header>
}
