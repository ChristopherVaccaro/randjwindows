import { Mail, Phone } from 'lucide-react'
import { alternate, email, fax, phone, tel } from '../site'

export default function Contact() {
  return <section className="wrap section split">
    <div>
      <p className="eyebrow">Contact R&amp;J Window Company</p>
      <h1>Get a free estimate</h1>
      <p className="lead">Call or email us about your window or door project in Rockland or Westchester County, NY.</p>
      <address className="contact">
        <a className="button" href={tel(phone)}><Phone aria-hidden="true" size={20} />Call {phone}</a>
        <a className="call" href={'mailto:' + email}><Mail aria-hidden="true" size={20} />{email}</a>
        <span>Alternate phone <a href={tel(alternate)}>{alternate}</a></span>
        <span>Fax {fax}</span>
      </address>
    </div>
    <aside>
      <h2>What to include</h2>
      <p>A few details help us understand your project.</p>
      <ul>
        <li>Your town and the best way to reach you</li>
        <li>How many windows or doors you’d like to replace</li>
        <li>Any styles you have in mind, or a photo of the existing opening</li>
      </ul>
      <p>Still deciding? Browse our <a href="/bay-bow-windows">bay and bow</a> or <a href="/casement-windows">casement</a> installations.</p>
    </aside>
  </section>
}
