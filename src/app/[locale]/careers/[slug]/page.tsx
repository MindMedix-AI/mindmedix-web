import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import CareerApplicationForm from '@/components/CareerApplicationForm'
import { getJobSlugs, getOpenJob } from '@/lib/careers'
import { translations, type Locale } from '@/lib/translations'

const BASE_URL = 'https://www.mindmedixai.health'

export async function generateStaticParams() {
  return getJobSlugs()
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string }
}): Promise<Metadata> {
  const typedLocale = (locale === 'en' ? 'en' : 'it') as Locale
  const job = getOpenJob(slug, typedLocale)
  if (!job) return {}

  const otherLocale = typedLocale === 'en' ? 'it' : 'en'
  const hasTranslation = getJobSlugs().some((entry) => entry.slug === slug && entry.locale === otherLocale)
  const languages: Record<string, string> = { [typedLocale]: `/${typedLocale}/careers/${slug}` }
  if (hasTranslation) {
    languages[otherLocale] = `/${otherLocale}/careers/${slug}`
    languages['x-default'] = `/en/careers/${slug}`
  }

  return {
    title: `${job.title} | ${typedLocale === 'it' ? 'Carriere' : 'Careers'}`,
    description: job.summary,
    alternates: {
      canonical: `/${typedLocale}/careers/${job.slug}`,
      languages,
    },
    openGraph: {
      title: `${job.title} | MindMedix AI`,
      description: job.summary,
      type: 'website',
      images: [{ url: `${BASE_URL}/mindmedix_ai_cover.jpeg`, width: 1200, height: 630 }],
    },
  }
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, char => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    }
    return map[char]
  })
}

function buildDescription(summary: string, responsibilities: string[], requirements: string[]): string {
  const lists = [
    responsibilities.length
      ? `<h3>Responsibilities</h3><ul>${responsibilities.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '',
    requirements.length
      ? `<h3>Requirements</h3><ul>${requirements.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '',
  ]
  return `<p>${escapeHtml(summary)}</p>${lists.join('')}`
}

export default function JobPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string }
}) {
  const typedLocale = (locale === 'en' ? 'en' : 'it') as Locale
  const job = getOpenJob(slug, typedLocale)
  if (!job) notFound()

  const t = translations[typedLocale].careers
  const employmentLabels = t.meta.employmentType as Record<string, string>
  const remoteLabels = t.meta.remote as Record<string, string>
  const employment = employmentLabels[job.employmentType] || job.employmentType
  const remote = job.remote ? remoteLabels[job.remote] : ''

  const dateFormatter = new Intl.DateTimeFormat(typedLocale === 'it' ? 'it-IT' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const posted = job.postedAt && !Number.isNaN(new Date(job.postedAt).getTime())
    ? dateFormatter.format(new Date(job.postedAt))
    : ''
  const closing = job.closingDate && !Number.isNaN(new Date(job.closingDate).getTime())
    ? dateFormatter.format(new Date(job.closingDate))
    : ''

  const schemaEmployment: Record<string, string> = {
    'full-time': 'FULL_TIME',
    'part-time': 'PART_TIME',
    contract: 'CONTRACTOR',
    internship: 'INTERN',
  }

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: buildDescription(job.summary, job.responsibilities || [], job.requirements || []),
    datePosted: job.postedAt,
    employmentType: schemaEmployment[job.employmentType] || 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'MindMedix AI',
      sameAs: BASE_URL,
      logo: `${BASE_URL}/logo.png`,
    },
    directApply: true,
    url: `${BASE_URL}/${typedLocale}/careers/${job.slug}`,
  }

  if (job.closingDate) jsonLd.validThrough = job.closingDate
  if (job.remote === 'remote') jsonLd.jobLocationType = 'TELECOMMUTE'

  const metaChips = [job.location, employment, remote].filter(Boolean)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main id="main-content" className="pt-32 pb-24 px-6 bg-void min-h-screen" tabIndex={-1}>
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-text-faint mb-10" aria-label="Breadcrumb">
            <Link href={`/${typedLocale}`} className="hover:text-text">Home</Link>
            <span aria-hidden>/</span>
            <Link href={`/${typedLocale}/careers`} className="hover:text-text">{t.label}</Link>
            <span aria-hidden>/</span>
            <span className="text-text-muted line-clamp-1">{job.title}</span>
          </nav>

          <Link
            href={`/${typedLocale}/careers`}
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text transition mb-8"
          >
            ← {t.job.back}
          </Link>

          <div className="grid lg:grid-cols-[1fr_340px] gap-12 items-start">
            <article>
              <header className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
                  {job.department}
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 text-balance">
                  {job.title}
                </h1>
                <p className="text-lg text-text-muted leading-relaxed mb-6">{job.summary}</p>

                <div className="flex flex-wrap gap-2">
                  {metaChips.map(chip => (
                    <span
                      key={chip}
                      className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-text-muted border border-white/10"
                    >
                      {chip}
                    </span>
                  ))}
                  {job.salaryRange && (
                    <span className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-text border border-line">
                      {job.salaryRange}
                    </span>
                  )}
                </div>
              </header>

              {job.content.trim() && (
                <div className="prose prose-invert prose-sm max-w-none prose-p:text-text-muted prose-p:leading-relaxed prose-a:text-text prose-strong:text-white mb-10">
                  <MDXRemote
                    source={job.content}
                    options={{
                      mdxOptions: {
                        remarkPlugins: [remarkGfm],
                        rehypePlugins: [rehypeSlug],
                        format: 'mdx',
                      },
                    }}
                  />
                </div>
              )}

              <div className="space-y-10">
                {(job.responsibilities?.length || 0) > 0 && (
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-4">{t.job.responsibilities}</h2>
                    <ul className="space-y-3">
                      {job.responsibilities!.map(item => (
                        <li key={item} className="flex items-start gap-3 text-text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-paper shrink-0 mt-2" aria-hidden />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {(job.requirements?.length || 0) > 0 && (
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-4">{t.job.requirements}</h2>
                    <ul className="space-y-3">
                      {job.requirements!.map(item => (
                        <li key={item} className="flex items-start gap-3 text-text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-paper shrink-0 mt-2" aria-hidden />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {(job.niceToHave?.length || 0) > 0 && (
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-4">{t.job.niceToHave}</h2>
                    <ul className="space-y-3">
                      {job.niceToHave!.map(item => (
                        <li key={item} className="flex items-start gap-3 text-text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-white/40 shrink-0 mt-2" aria-hidden />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {(job.benefits?.length || 0) > 0 && (
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-4">{t.job.benefits}</h2>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {job.benefits!.map(item => (
                        <li key={item} className="flex items-start gap-3 text-text-muted">
                          <svg className="w-5 h-5 text-text-muted shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {(job.hiringProcess?.length || 0) > 0 && (
                  <section>
                    <h2 className="text-xl font-semibold text-white mb-4">{t.job.process}</h2>
                    <ol className="space-y-3">
                      {job.hiringProcess!.map((item, index) => (
                        <li key={item} className="flex items-start gap-3 text-text-muted">
                          <span className="w-6 h-6 rounded-full bg-white/10 text-text-muted text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </article>

            <aside className="lg:sticky lg:top-28 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-lg font-semibold text-white mb-2">{t.job.applyTitle}</h2>
                <p className="text-sm text-text-muted leading-relaxed mb-5">{t.job.applyIntro}</p>
                <a
                  href="#apply"
                  className="block text-center px-5 py-3 text-sm font-medium bg-paper text-ink rounded-lg hover:bg-paper-soft transition"
                >
                  {t.job.applyCta}
                </a>
              </div>

              <dl className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4 text-sm">
                {job.salaryRange && (
                  <div>
                    <dt className="text-text-faint mb-1">{t.meta.salary}</dt>
                    <dd className="text-text">{job.salaryRange}</dd>
                  </div>
                )}
                {posted && (
                  <div>
                    <dt className="text-text-faint mb-1">{t.meta.posted}</dt>
                    <dd className="text-text">{posted}</dd>
                  </div>
                )}
                {closing && (
                  <div>
                    <dt className="text-text-faint mb-1">{t.meta.closing}</dt>
                    <dd className="text-text">{closing}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-text-faint mb-1">{typedLocale === 'it' ? 'Sede' : 'Location'}</dt>
                  <dd className="text-text">{job.location}</dd>
                </div>
              </dl>
            </aside>
          </div>

          <section id="apply" className="max-w-3xl mt-16 scroll-mt-28">
            <CareerApplicationForm locale={typedLocale} jobSlug={job.slug} jobTitle={job.title} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
