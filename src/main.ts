// The HTML includes all navigation and full-size photo links even without JavaScript.
const toggle = document.querySelector<HTMLButtonElement>('#toggle')!
const nav = document.querySelector<HTMLElement>('#navigation')!
const mobile = matchMedia('(max-width: 56rem)')

function setMenu(open: boolean) {
  toggle.hidden = !mobile.matches
  toggle.setAttribute('aria-expanded', String(open))
  nav.hidden = mobile.matches && !open
}

setMenu(false)
mobile.addEventListener('change', () => setMenu(false))
toggle.addEventListener('click', () => setMenu(nav.hidden))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    setMenu(false)
    toggle.focus()
  }
})

function setupSlider(slider: HTMLElement) {
  const slides = [...slider.querySelectorAll('img')]
  const caption = slider.querySelector('span')!
  const controls = slider.querySelector<HTMLElement>('.controls')!
  const [previous, next] = controls.querySelectorAll('button')
  let current = 0
  function move(step: number) {
    slides[current].hidden = true
    current = (current + step + slides.length) % slides.length
    slides[current].hidden = false
    caption.textContent = slides[current].alt + ' (' + (current + 1) + ' of ' + slides.length + ')'
  }
  controls.hidden = false
  previous.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
}

function setupGallery(gallery: HTMLElement) {
  const viewer = gallery.querySelector('dialog')!
  if (!viewer.showModal) return
  const links = [...gallery.querySelectorAll<HTMLAnchorElement>('a[data-project]')]
  const photo = viewer.querySelector('img')!
  const caption = viewer.querySelector('span')!
  const [previous, next] = viewer.querySelectorAll('.viewer button')
  let current = 0
  let opener: HTMLAnchorElement

  function show(index: number) {
    current = (index + links.length) % links.length
    const link = links[current]
    photo.alt = link.querySelector('img')!.alt
    photo.src = link.href
    caption.textContent = 'Project ' + link.dataset.project + ' · ' + link.dataset.phase + ' — ' + photo.alt
  }
  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      opener = link
      show(index)
      viewer.showModal()
    })
  })
  previous.addEventListener('click', () => show(current - 1))
  next.addEventListener('click', () => show(current + 1))
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1)
    if (event.key === 'ArrowRight') show(current + 1)
  })
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })
  viewer.addEventListener('close', () => opener.focus())
}

document.querySelectorAll<HTMLElement>('.slider').forEach(setupSlider)
document.querySelectorAll<HTMLElement>('.gallery').forEach(setupGallery)
