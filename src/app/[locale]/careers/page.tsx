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
      ? 'Join MindMedix AI and help build predictive operational intelligence for European hospitals. Open roles in engineering, machine learning, and clinical data.'
      : 'Unisciti a MindMedix AI e contribuisci a costruire intelligenza operativa predittiva per gli ospedali europei. Posizioni aperte in ingegneria, machine learning e dati clinici.',
    alternates: {
      canonical: `/${locale}/careers`,
    },
    openGraph: {
      title: isEn ? 'Careers at MindMedix AI' : 'Carriere in MindMedix AI',
      description: isEn
        ? 'Build the operational infrastructure of European healthcare with a small, senior team.'
        : 'Costruisci l\'infrastruttura operativa della sanità europea con un team piccolo e senior.',
      images: [{ url: 'https://mindmedixai.health/mindmedix_ai_cover.jpeg', width: 1200, height: 630 }],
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
      <main id="main-content" className="pt-32 pb-24 px-6 bg-[#0a1929] min-h-screen" tabIndex={-1}>
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-10" aria-label="Breadcrumb">
            <Link href={`/${typedLocale}`} className="hover:text-[#2d8cff]">
              {typedLocale === 'it' ? 'Home' : 'Home'}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-slate-300">{typedLocale === 'it' ? 'Carriere' : 'Careers'}</span>
          </nav>

          <header className="max-w-3xl mb-16">
            <p className="text-sm font-medium text-[#2d8cff] tracking-widest uppercase mb-4">{t.label}</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6 text-balance">
              {t.title}
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">{t.intro}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#open-roles"
                className="px-5 py-3 text-sm font-medium bg-[#2d8cff] text-white rounded-lg hover:bg-[#2472d9] transition"
              >
                {t.heroCta}
              </a>
              <a
                href="#general-application"
                className="px-5 py-3 text-sm font-medium border border-white/15 text-slate-200 rounded-lg hover:border-[#2d8cff]/50 hover:text-white transition"
              >
                {t.heroSecondary}
              </a>
            </div>
          </header>

          <section aria-labelledby="culture-title" className="mb-20">
            <p className="text-xs font-semibold text-[#2d8cff] uppercase tracking-widest mb-2">{t.cultureLabel}</p>
            <h2 id="culture-title" className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              {t.cultureTitle}
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-3xl mb-8">{t.cultureIntro}</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.culture.map(item => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="benefits-title" className="mb-20">
            <p className="text-xs font-semibold text-[#2d8cff] uppercase tracking-widest mb-2">{t.benefitsLabel}</p>
            <h2 id="benefits-title" className="text-2xl sm:text-3xl font-semibold text-white mb-8">
              {t.benefitsTitle}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {t.benefits.map(benefit => (
                <li key={benefit} className="flex items-start gap-3 text-slate-300">
                  <svg className="w-5 h-5 text-[#2d8cff] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="open-roles" aria-labelledby="roles-title" className="mb-20 scroll-mt-28">
            <p className="text-xs font-semibold text-[#2d8cff] uppercase tracking-widest mb-2">{t.rolesLabel}</p>
            <h2 id="roles-title" className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              {t.rolesTitle}
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-3xl mb-8">{t.rolesIntro}</p>

            {jobs.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-5">
                {jobs.map(job => (
                  <JobCard key={`${job.locale}-${job.slug}`} job={job} locale={typedLocale} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                <h3 className="text-lg font-semibold text-white mb-2">{t.noRoles}</h3>
                <p className="text-sm text-slate-400 max-w-xl mx-auto">{t.noRolesDesc}</p>
              </div>
            )}
          </section>

          <section id="general-application" aria-labelledby="general-title" className="scroll-mt-28">
            <div className="max-w-2xl mb-8">
              <h2 id="general-title" className="text-2xl sm:text-3xl font-semibold text-white mb-3">
                {t.generalTitle}
              </h2>
              <p className="text-slate-400 leading-relaxed">{t.generalDesc}</p>
              <p className="text-sm text-slate-500 mt-3">{t.questions}</p>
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
