import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  ['4section_bow', 'Four-section bow window framed by black shutters'],
  ['slideout_open_picture', 'Picture window with open side panels'],
  ['2casement_picture', 'Twin casements around a picture window on a brick home'],
  ['3pane_slideout', 'Three-panel sliding window on light siding'],
  ['5section_bay', 'Five-section bay window on a split-level home'],
]

export default function ImageSlider() {
  return <figure className="slider" aria-label="Featured installations">
    {slides.map(([file, alt], index) => (
      <img key={file} src={'/images/' + file + '.jpg'} width="407" height="267"
        hidden={index !== 0} alt={alt} loading={index ? 'lazy' : 'eager'}
        fetchPriority={index ? 'low' : 'high'} />
    ))}
    <figcaption>
      <span aria-live="polite" aria-atomic="true">{slides[0][1]}</span>
      <div className="controls" hidden>
        <button aria-label="Previous installation"><ChevronLeft aria-hidden="true" /></button>
        <button aria-label="Next installation"><ChevronRight aria-hidden="true" /></button>
      </div>
    </figcaption>
  </figure>
}
