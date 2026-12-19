export const origin = 'https://www.randjwindows.com'
export const company = 'R&J Window Company'
export const phone = '845-268-0165'
export const alternate = '845-735-7602'
export const fax = '845-268-0165'
export const email = 'rjvwindows@gmail.com'
export const license = '13VH05500600'
export const tel = (number: string) => 'tel:+1' + number.replaceAll('-', '')

export const pages = {
  '/': {
    label: 'Home',
    title: 'Replacement Windows & Doors in Rockland & Westchester | R&J',
    description: 'R&J Window Company installs replacement windows and entry doors in Rockland and Westchester counties, NY. Serving homes since 1978. Get a free estimate.',
    image: '4section_bow.jpg',
  },
  '/about': {
    label: 'About us',
    title: 'About R&J Window Company | Serving New York Homes Since 1978',
    description: 'Meet R&J Window Company and explore our window, door and exterior work for houses and apartments in Rockland and Westchester. References available on request.',
    image: '5section_bay.jpg',
  },
  '/bay-bow-windows': {
    label: 'Bay & bow windows',
    title: 'Bay & Bow Windows in Rockland & Westchester, NY | R&J',
    description: 'Compare angled bay windows with curved bow windows. See five R&J installations before and after, then request a free estimate for your home.',
    image: '5section_bay.jpg',
  },
  '/casement-windows': {
    label: 'Casement windows',
    title: 'Casement Windows in Rockland & Westchester, NY | R&J',
    description: 'See how casement windows open and compare five replacement projects from R&J Window Company. Ask about a free estimate in Rockland or Westchester County.',
    image: '2casement_picture.jpg',
  },
  '/contact': {
    label: 'Contact',
    title: 'Contact R&J Window Company | Free Window & Door Estimates',
    description: 'Call 845-268-0165 or email R&J Window Company for a free window or door estimate in Rockland or Westchester County, New York. See what to include.',
    image: 'slideout_open_picture.jpg',
  },
}
export type Route = keyof typeof pages
export const routes = Object.keys(pages) as Route[]
export function isRoute(path: string): path is Route {
  return Object.hasOwn(pages, path)
}
