import { ArrowRight } from 'lucide-react'
import Gallery from '../components/Gallery'

export default function BayBowWindows() {
  return <>
    <section className="tint">
      <div className="wrap section split">
        <div>
          <p className="eyebrow">Window installation</p>
          <h1>Bay &amp; bow windows</h1>
          <p className="lead">Both styles project beyond the wall, bringing in light from more than one direction.</p>
          <a className="button" href="/contact">Get a free estimate <ArrowRight aria-hidden="true" /></a>
        </div>
        <div>
          <h2>What’s the difference?</h2>
          <p>A <strong>bay window</strong> usually has a large center pane and two angled side windows. A <strong>bow window</strong> uses a series of narrower panels to form a gentle curve.</p>
          <p>We can look at your existing opening and discuss how far a new window could extend. Prefer a flatter profile? Explore <a href="/casement-windows">casement windows</a>.</p>
        </div>
      </div>
    </section>
    <Gallery projects={[
      ['sections', 'sections_bay', 'Divided window above a garage', 'Bay window with tall panes and white trim'],
      ['three_casement', 'three_casement_bay', 'Three casements in a flat opening', 'Bay window with angled sides'],
      ['white_picture', 'white_bay', 'White-framed picture window', 'White bay window in the same opening'],
      ['white_picture_window', 'white_five_panel', 'Wide picture window', 'Five white-framed window panels'],
      ['many_panels', 'full_length', 'Window divided into small panes', 'Full-length replacement panes'],
    ]} />
  </>
}
