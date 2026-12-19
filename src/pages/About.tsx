import { ArrowRight } from 'lucide-react'

export default function About() {
  return <section className="wrap section split">
    <div>
      <p className="eyebrow">Serving local homes since 1978</p>
      <h1>About R&amp;J Window Company</h1>
      <p className="lead">We replace windows and doors in Rockland and Westchester counties, from a pair of windows in a house to hundreds in an apartment building.</p>
      <h2>Choosing your windows</h2>
      <p>Tell us what you want to change. We can help you compare a wider view from a <a href="/bay-bow-windows">bay or bow window</a> with the ventilation of <a href="/casement-windows">casement windows</a>. We also install double-hung and storm windows.</p>
      <h2>Other exterior work</h2>
      <p>Ask us about entry doors, gutters, leaders (downspouts), trim and fascia. Our installers are insured, and we’re happy to provide references on request.</p>
      <a className="button" href="/contact">Discuss your project <ArrowRight aria-hidden="true" /></a>
    </div>
    <figure className="photo">
      <img src="/images/5section_bay.jpg" alt="Five-section bay window on a split-level home" width="407" height="267" />
      <figcaption>Bay window installation by R&amp;J</figcaption>
    </figure>
  </section>
}
