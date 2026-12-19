import { ArrowRight } from 'lucide-react'
import Gallery from '../components/Gallery'

export default function CasementWindows() {
  return <>
    <section className="tint">
      <div className="wrap section split">
        <div>
          <p className="eyebrow">Window installation</p>
          <h1>Casement windows</h1>
          <p className="lead">A casement window hinges on one side and swings outward, usually with a crank you turn from indoors.</p>
          <a className="button" href="/contact">Get a free estimate <ArrowRight aria-hidden="true" /></a>
        </div>
        <div>
          <h2>Where do casements work well?</h2>
          <p>Try a crank handle over a kitchen sink, where lifting a sash can be awkward. For a wider opening, pair a fixed picture window with a casement on either side for ventilation.</p>
          <p>Think about clearance outside, especially near paths or decks. For a window that extends beyond the wall, compare <a href="/bay-bow-windows">bay and bow windows</a>.</p>
        </div>
      </div>
    </section>
    <Gallery projects={[
      ['three_sets_orig', 'three_sets_finished', 'Original bank of windows', 'Replacement windows in three sets'],
      ['picture_window_orig', 'picture_window_finished', 'Original picture window and side panels', 'Picture window with new side casements'],
      ['stone_picture_orig', 'stone_picture_finished', 'Original window in stone facade', 'New casements set in stone'],
      ['picture_casement_orig', 'picture_casement_finished', 'Original wide front window', 'Replacement picture window and casements'],
      ['bottom_picture_orig', 'bottom_picture_finished', 'Lower-level window with double-hung side panels', 'Picture window with casements above the garage'],
    ]} />
  </>
}
