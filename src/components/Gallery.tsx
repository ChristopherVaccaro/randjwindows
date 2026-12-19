import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type Project = [before: string, after: string, beforeAlt: string, afterAlt: string]

export default function Gallery({ projects }: { projects: Project[] }) {
  return <section className="gallery wrap section">
    <h2>Before &amp; after</h2>
    <p>Select any photo to enlarge it.</p>
    <div className="pairs">
      {projects.map(([before, after, beforeAlt, afterAlt], index) => (
        <div key={before} className="pair">
          {[before, after].map((file, position) => {
            const phase = position ? 'After' : 'Before'
            const base = '/images/photogallery/' + file
            return <a key={file} href={base + '_large.jpg'} data-project={index + 1} data-phase={phase}>
              <span>{phase}</span>
              <img src={base + '_thumb.jpg'} alt={position ? afterAlt : beforeAlt}
                loading="lazy" width="150" height="100" />
            </a>
          })}
        </div>
      ))}
    </div>
    <dialog aria-label="Project photos">
      <form method="dialog">
        <button aria-label="Close photo"><X aria-hidden="true" /></button>
      </form>
      <img alt="" width="428" height="285" />
      <div className="viewer">
        <button aria-label="Previous photo"><ChevronLeft aria-hidden="true" /></button>
        <span aria-live="polite" aria-atomic="true"></span>
        <button aria-label="Next photo"><ChevronRight aria-hidden="true" /></button>
      </div>
    </dialog>
  </section>
}
