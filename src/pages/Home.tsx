import { ArrowRight } from 'lucide-react'
import ImageSlider from '../components/ImageSlider'

export default function Home() {
  return <>
    <section className="wrap hero">
      <div>
        <p className="eyebrow">R&amp;J Window Company · Est. 1978</p>
        <h1>Replacement windows &amp; doors</h1>
        <p className="lead">We install windows and entry doors in houses and apartments throughout Rockland and Westchester counties, NY.</p>
        <a className="button" href="/contact">Get a free estimate <ArrowRight aria-hidden="true" /></a>
      </div>
      <ImageSlider />
    </section>
    <section className="tint">
      <div className="wrap section">
        <p className="eyebrow">Our work</p>
        <h2>Which window fits your home?</h2>
        <div className="options">
          <a href="/bay-bow-windows">
            <img src="/images/5section_bay.jpg" alt="" width="407" height="267" loading="lazy" />
            <div><h3>Bay &amp; bow windows</h3>
              <p>Extend your view with an angled bay or a gently curved bow.</p>
              <span>See bay &amp; bow projects <ArrowRight aria-hidden="true" /></span>
            </div>
          </a>
          <a href="/casement-windows">
            <img src="/images/2casement_picture.jpg" alt="" width="407" height="267" loading="lazy" />
            <div><h3>Casement windows</h3>
              <p>Let in a breeze with side-hinged windows that swing outward.</p>
              <span>See casement projects <ArrowRight aria-hidden="true" /></span>
            </div>
          </a>
        </div>
        <p>We also install double-hung and storm windows, entry doors, gutters, downspouts, trim and fascia. <a href="/about">More about R&amp;J</a></p>
      </div>
    </section>
  </>
}
