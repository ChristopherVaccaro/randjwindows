import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { company, email, isRoute, origin, pages, phone, tel } from './site'
export { routes, origin } from './site'

function metadataFor(path: string) {
  if (!isRoute(path)) return <>
    <title>Page not found | R&amp;J Window Company</title>
    <meta name="robots" content="noindex" />
  </>
  const { title, description, image } = pages[path]
  const url = origin + path
  const photo = origin + '/images/' + image
  const businessId = origin + '/#business'
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HomeAndConstructionBusiness', '@id': businessId,
        name: company, url: origin + '/', telephone: tel(phone).slice(4), email,
        foundingDate: '1978', logo: origin + '/images/rj_logo.png', image: photo,
        areaServed: ['Rockland County, NY', 'Westchester County, NY'],
      },
      {
        '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage',
        url, name: title, description, inLanguage: 'en-US', about: { '@id': businessId },
      },
    ],
  }
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={company} />
    <meta property="og:url" content={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={photo} />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replaceAll('<', '\\u003c'),
    }} />
  </>
}

export function render(template: string, path: string) {
  const metadata = renderToStaticMarkup(metadataFor(path))
  const body = renderToStaticMarkup(<App path={path} />)
  return template.replace('<!--metadata-->', () => metadata).replace('<!--page-->', () => body)
}
