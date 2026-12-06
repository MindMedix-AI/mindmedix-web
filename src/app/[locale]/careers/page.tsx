import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import JobCard from '@/components/JobCard'
import CareerApplicationForm from '@/components/CareerApplicationForm'
import { getJobs } from '@/lib/careers'
import { translations, type Locale } from '@/lib/translations'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Careers' : 'Carriere',
    description: isEn
      ? 'Join MindMedix AI in developing workforce decision intelligence for hospitals. Roles in product, engineering and data.'
      : 'Unisciti a MindMedix AI nello sviluppo della decision intelligence della forza lavoro per gli ospedali. Ruoli in prodotto, ingegneria e dati.',
    alternates: {
      canonical: `/${locale}/careers`,
    languages: {
      en: '/en/careers',
      it: '/it/careers',
      'x-default': '/en/careers',
    },
    },
    openGraph: {
      title: isEn ? 'Careers at MindMedix AI' : 'Carriere in MindMedix AI',
      description: isEn
        ? 'Build the operational infrastructure of European healthcare with a small, senior team.'
        : 'Costruisci l\'infrastruttura operativa della sanità europea con un team piccolo e senior.',
      images: [{ url: 'https://www.mindmedixai.health/mindmedix_ai_cover.jpeg', width: 1200, height: 630 }],
    },
  }
}

export default function CareersPage({ params: { locale } }: { params: { locale: string } }) {
  const typedLocale = (locale === 'en' ? 'en' : 'it') as Locale
  const t = translations[typedLocale].careers
  const jobs = getJobs(typedLocale)

  return (
    <>
      <Nav />
      <main id="main-content" className="pt-32 pb-24 px-6 bg-void min-h-screen" tabIndex={-1}>
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-text-faint mb-10" aria-label="Breadcrumb">
            <Link href={`/${typedLocale}`} className="hover:text-text">
              {typedLocale === 'it' ? 'Home' : 'Home'}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-text-muted">{typedLocale === 'it' ? 'Carriere' : 'Careers'}</span>
          </nav>

          <header className="max-w-3xl mb-16">
            <p className="text-sm font-medium text-text-muted tracking-widest uppercase mb-4">{t.label}</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6 text-balance">
              {t.title}
            </h1>
            <p className="text-lg text-text-muted leading-relaxed mb-8">{t.intro}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#open-roles"
                className="px-5 py-3 text-sm font-medium bg-paper text-ink rounded-lg hover:bg-paper-soft transition"
              >
                {t.heroCta}
              </a>
              <a
                href="#general-application"
                className="px-5 py-3 text-sm font-medium border border-white/15 text-text rounded-lg hover:border-line-strong hover:text-white transition"
              >
                {t.heroSecondary}
              </a>
            </div>
          </header>

          <section aria-labelledby="culture-title" className="mb-20">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">{t.cultureLabel}</p>
            <h2 id="culture-title" className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              {t.cultureTitle}
            </h2>
            <p className="text-text-muted leading-relaxed max-w-3xl mb-8">{t.cultureIntro}</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.culture.map(item => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="benefits-title" className="mb-20">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">{t.benefitsLabel}</p>
            <h2 id="benefits-title" className="text-2xl sm:text-3xl font-semibold text-white mb-8">
              {t.benefitsTitle}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {t.benefits.map(benefit => (
                <li key={benefit} className="flex items-start gap-3 text-text-muted">
                  <svg className="w-5 h-5 text-text-muted shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="open-roles" aria-labelledby="roles-title" className="mb-20 scroll-mt-28">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">{t.rolesLabel}</p>
            <h2 id="roles-title" className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              {t.rolesTitle}
            </h2>
            <p className="text-text-muted leading-relaxed max-w-3xl mb-8">{t.rolesIntro}</p>

            {jobs.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-5">
                {jobs.map(job => (
                  <JobCard key={`${job.locale}-${job.slug}`} job={job} locale={typedLocale} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                <h3 className="text-lg font-semibold text-white mb-2">{t.noRoles}</h3>
                <p className="text-sm text-text-muted max-w-xl mx-auto">{t.noRolesDesc}</p>
              </div>
            )}
          </section>

          <section id="general-application" aria-labelledby="general-title" className="scroll-mt-28">
            <div className="max-w-2xl mb-8">
              <h2 id="general-title" className="text-2xl sm:text-3xl font-semibold text-white mb-3">
                {t.generalTitle}
              </h2>
              <p className="text-text-muted leading-relaxed">{t.generalDesc}</p>
              <p className="text-sm text-text-faint mt-3">{t.questions}</p>
            </div>
            <div className="max-w-3xl">
              <CareerApplicationForm locale={typedLocale} jobSlug="general" />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
