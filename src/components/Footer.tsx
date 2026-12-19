import { ArrowUpRight } from 'lucide-react'
import { alternate, company, email, license, pages, phone, routes, tel } from '../site'

export default function Footer({ path }: { path: string }) {
  return <footer>
    {path !== '/contact' && <div className="estimate">
      <div className="wrap">
        <div>
          <h2>What are you looking to replace?</h2>
          <p>Call <a href={tel(phone)}>{phone}</a> to talk through your project.</p>
        </div>
        <a className="button" href="/contact">Get a free estimate <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>}
    <div className="wrap bottom">
      <div>
        <strong>{company}</strong>
        <p>Rockland &amp; Westchester counties, NY</p>
        <p>License number {license}</p>
      </div>
      <nav aria-label="Footer">
        {routes.map(route => <a key={route} href={route}>{pages[route].label}</a>)}
      </nav>
      <address>
        <a href={tel(phone)}>{phone}</a>
        <a href={tel(alternate)}>{alternate}</a>
        <a href={'mailto:' + email}>{email}</a>
      </address>
    </div>
    <div className="wrap copyright">© {new Date().getFullYear()} {company}</div>
  </footer>
}
