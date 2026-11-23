import type { Metadata } from 'next'

export const SITE = {
  name: 'MindMedix AI',
  fullName: 'MindMedix AI',
  url: 'https://www.mindmedixai.health',
  locale: {
    default: 'it-IT',
    en: 'en-US',
    it: 'it-IT',
  },
  email: 'contact@mindmedixai.health',
  privacyEmail: 'privacy@mindmedixai.health',
  careersEmail: 'careers@mindmedixai.health',
} as const

export const OG_IMAGE = '/mindmedix_ai_cover.jpeg'

export function metadataBase(): URL {
  return new URL(SITE.url)
}

interface SeoInput {
  title: string
  description: string
  path?: string
  canonical?: string
  locale?: string
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
  tags?: string[]
  robots?: Metadata['robots']
}

export function buildMetadata(input: SeoInput): Metadata {
  const { title, description, path = '', canonical, locale = 'en-US', type = 'website', publishedTime, authors, tags, robots } = input
  const canonicalUrl = canonical ?? `${SITE.url}/${locale === 'en-US' ? 'en' : 'it'}${path}`
  const languages: Record<string, string> = {
    'en-US': `/en${path}`,
    'it-IT': `/it${path}`,
    'en-GB': `/en${path}`,
    'x-default': `/it${path}`,
  }

  const metadata: Metadata = {
    title,
    description,
    metadataBase: metadataBase(),
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(
        Object.entries(languages).map(([key, value]) => [key, value])
      ) as never,
    },
    openGraph: {
      title,
      description,
      type,
      url: canonicalUrl,
      siteName: SITE.name,
      locale,
      images: [
        {
          url: `${SITE.url}${OG_IMAGE}`,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — Hospital Workforce Intelligence`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE.url}${OG_IMAGE}`],
    },
    robots,
  }

  if (type === 'article') {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: 'article',
      publishedTime,
      authors: authors ?? [],
      tags,
    }
  }

  return metadata
}

export function buildJsonLdBase(locale: string) {
  const orgId = `${SITE.url}/#organization`
  const personId = `${SITE.url}/en/team/#person`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': orgId,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo.png`,
      description:
        'Hospital Workforce Intelligence and Orchestration Platform for European hospitals. Predictive workforce intelligence, resilience monitoring, scenario optimization and staffing coordination.',
      foundingDate: '2024',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ancona',
        addressCountry: 'IT',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE.email,
        contactType: 'institutional inquiry',
        availableLanguage: ['Italian', 'English'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: 'Hospital Workforce Intelligence and Orchestration Platform',
      publisher: { '@id': orgId },
      inLanguage: ['en', 'it'],
    },
  ]
}
