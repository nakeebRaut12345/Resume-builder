import { useEffect } from 'react'
import {
  absoluteUrl,
  BIODATA_HOME_DESCRIPTION,
  BIODATA_HOME_TITLE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_NAME,
} from '../config/site'
import { templates, templateById } from '../data/templates'
import type { AppRoute } from './routes'

type SeoHeadProps = {
  route: AppRoute
}

function pageSeo(route: AppRoute) {
  if (route.view === 'home' && route.category === 'biodata') {
    return {
      title: BIODATA_HOME_TITLE,
      description: BIODATA_HOME_DESCRIPTION,
      path: route.path,
    }
  }

  if (route.view === 'resume') {
    const template = templateById(route.template)
    return {
      title: `${template.title} Template | Free Resume Builder`,
      description: `${template.description} Build a free resume with this template and download a PDF. No login required.`,
      path: route.path,
    }
  }

  if (route.view === 'biodata') {
    const floral = route.template === 'floral'
    return {
      title: floral
        ? 'Floral Marriage Biodata Template | Free PDF Download'
        : 'Classic Marriage Biodata Template | Free PDF Download',
      description: floral
        ? 'Create a free floral biodata online. Add personal details beside the photo, customize corner designs, and download a PDF.'
        : 'Create a free marriage biodata online. Add personal, family, and contact details, then download a PDF.',
      path: route.path,
    }
  }

  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: route.path,
  }
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function SeoHead({ route }: SeoHeadProps) {
  const seo = pageSeo(route)

  useEffect(() => {
    const url = absoluteUrl(seo.path)
    const image = absoluteUrl('/ResumeBuilderLogo.png')

    document.title = seo.title
    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: seo.description,
    })
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: 'index,follow',
    })
    upsertLink('canonical', url)
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: seo.title,
    })
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seo.description,
    })
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: url,
    })
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: image,
    })
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: seo.title,
    })
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seo.description,
    })
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: image,
    })

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: absoluteUrl('/'),
          description: HOME_DESCRIPTION,
        },
        {
          '@type': 'WebApplication',
          name: SITE_NAME,
          url,
          description: seo.description,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'WebPage',
          name: seo.title,
          url,
          description: seo.description,
          isPartOf: {
            '@type': 'WebSite',
            name: SITE_NAME,
            url: absoluteUrl('/'),
          },
        },
        ...(route.view === 'home' && route.category === 'resume'
          ? [
              {
                '@type': 'ItemList',
                name: 'Resume templates',
                itemListElement: templates.map((template, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: template.title,
                  url: absoluteUrl(`/resume/${template.id}`),
                })),
              },
            ]
          : []),
        ...(route.view === 'home' && route.category === 'biodata'
          ? [
              {
                '@type': 'ItemList',
                name: 'Marriage biodata templates',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Classic Marriage Biodata',
                    url: absoluteUrl('/biodata/classic'),
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Floral Marriage Biodata',
                    url: absoluteUrl('/biodata/floral'),
                  },
                ],
              },
            ]
          : []),
        ...(route.view === 'resume' || route.view === 'biodata'
          ? [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: absoluteUrl('/'),
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name:
                      route.view === 'biodata'
                        ? 'Marriage biodata templates'
                        : 'Resume templates',
                    item: absoluteUrl(
                      route.view === 'biodata' ? '/marriage-biodata' : '/',
                    ),
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: seo.title,
                    item: url,
                  },
                ],
              },
            ]
          : []),
      ],
    }

    let script = document.getElementById('seo-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'seo-jsonld'
      script.setAttribute('type', 'application/ld+json')
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)
  }, [route, seo.description, seo.path, seo.title])

  return null
}
