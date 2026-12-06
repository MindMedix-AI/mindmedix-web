import { statSync } from 'node:fs'
import { join } from 'node:path'
import { MetadataRoute } from 'next'
import { getAllSlugs } from '@/lib/posts'
import { getJobSlugs } from '@/lib/careers'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.mindmedixai.health'
  const sourceFiles: Record<string, string> = {
    '': 'src/app/[locale]/page.tsx',
    '/platform': 'src/components/pages/PlatformPage.tsx',
    '/hospitals': 'src/components/pages/HospitalsPage.tsx',
    '/integrations': 'src/components/pages/IntegrationsPage.tsx',
    '/pilot': 'src/components/pages/PilotPage.tsx',
    '/research': 'src/components/pages/ResearchPage.tsx',
    '/security': 'src/components/pages/SecurityPage.tsx',
    '/staffing': 'src/components/pages/StaffingPage.tsx',
    '/contact': 'src/components/pages/ContactPage.tsx',
    '/about': 'src/components/pages/AboutPage.tsx',
    '/careers': 'src/app/[locale]/careers/page.tsx',
    '/blog': 'src/app/[locale]/blog/page.tsx',
    '/team': 'src/app/[locale]/team/page.tsx',
    '/privacy': 'src/app/[locale]/privacy/page.tsx',
    '/terms': 'src/app/[locale]/terms/page.tsx',
  }
  const lastModifiedFor = (path: string): Date => {
    try {
      return statSync(join(process.cwd(), sourceFiles[path] ?? 'src/app/[locale]/layout.tsx')).mtime
    } catch {
      return new Date(0)
    }
  }
  const locales = ['en', 'it'] as const

  const pages: Array<{ path: string; priority: number; changeFreq: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
    { path: '', priority: 1.0, changeFreq: 'weekly' },
    { path: '/platform', priority: 0.9, changeFreq: 'weekly' },
    { path: '/hospitals', priority: 0.8, changeFreq: 'monthly' },
    { path: '/integrations', priority: 0.8, changeFreq: 'monthly' },
    { path: '/pilot', priority: 0.9, changeFreq: 'monthly' },
    { path: '/research', priority: 0.8, changeFreq: 'monthly' },
    { path: '/security', priority: 0.8, changeFreq: 'monthly' },
    { path: '/staffing', priority: 0.7, changeFreq: 'monthly' },
    { path: '/contact', priority: 0.8, changeFreq: 'monthly' },
    { path: '/about', priority: 0.7, changeFreq: 'monthly' },
    { path: '/careers', priority: 0.8, changeFreq: 'weekly' },
    { path: '/blog', priority: 0.3, changeFreq: 'monthly' },
    { path: '/team', priority: 0.6, changeFreq: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/terms', priority: 0.3, changeFreq: 'yearly' },
  ]

  const entries: MetadataRoute.Sitemap = []

  for (const page of pages) {
    for (const locale of locales) {
      const url = `${baseUrl}/${locale}${page.path}`
      const alternateLanguages: Record<string, string> = {}
      for (const l of locales) alternateLanguages[l] = `${baseUrl}/${l}${page.path}`
      alternateLanguages['x-default'] = `${baseUrl}/en${page.path}`
      entries.push({
        url,
        lastModified: lastModifiedFor(page.path),
        changeFrequency: page.changeFreq,
        priority: page.priority,
        alternates: { languages: alternateLanguages },
      })
    }
  }

  const blogSlugs = getAllSlugs().filter(({ slug }) => slug !== 'test-of-admin-page')
  for (const { slug, locale } of blogSlugs) {
    const otherLocale = locale === 'en' ? 'it' : 'en'
    const hasTranslation = blogSlugs.some((s) => s.slug === slug && s.locale === otherLocale)
    const languages: Record<string, string> = { [locale]: `${baseUrl}/${locale}/blog/${slug}` }
    if (hasTranslation) {
      languages[otherLocale] = `${baseUrl}/${otherLocale}/blog/${slug}`
      languages['x-default'] = `${baseUrl}/en/blog/${slug}`
    }
    entries.push({
      url: `${baseUrl}/${locale}/blog/${slug}`,
      lastModified: lastModifiedFor('/blog'),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages },
    })
  }

  const jobSlugs = getJobSlugs()
  for (const { slug, locale } of jobSlugs) {
    const otherLocale = locale === 'en' ? 'it' : 'en'
    const hasTranslation = jobSlugs.some((s) => s.slug === slug && s.locale === otherLocale)
    const languages: Record<string, string> = { [locale]: `${baseUrl}/${locale}/careers/${slug}` }
    if (hasTranslation) {
      languages[otherLocale] = `${baseUrl}/${otherLocale}/careers/${slug}`
      languages['x-default'] = `${baseUrl}/en/careers/${slug}`
    }
    entries.push({
      url: `${baseUrl}/${locale}/careers/${slug}`,
      lastModified: lastModifiedFor('/careers'),
      changeFrequency: 'weekly',
      priority: 0.7,
      alternates: { languages },
    })
  }

  return entries
}
