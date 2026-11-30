'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { site } from '@/content/site'

export default function Footer() {
  const { locale } = useLanguage()
  const isIt = locale === 'it'
  const t = (path: string) => `/${locale}${path}`

  const columns = isIt
    ? [
        {
          title: 'Piattaforma',
          links: [
            { href: '/platform', label: 'Panoramica' },
            { href: '/hospitals', label: 'Ospedali' },
            { href: '/staffing', label: 'Agenzie per il lavoro' },
            { href: '/integrations', label: 'Integrazioni' },
          ],
        },
        {
          title: 'Azienda',
          links: [
            { href: '/about', label: 'Chi siamo' },
            { href: '/team', label: 'Leadership' },
            { href: '/pilot', label: 'Partnership con gli ospedali fondatori' },
            { href: '/careers', label: 'Lavora con noi' },
            { href: '/contact', label: 'Contatto' },
          ],
        },
        {
          title: 'Risorse',
          links: [
            { href: '/research', label: 'Ricerca ed evidenze' },
            { href: '/security', label: 'Sicurezza e privacy' },
            { href: '/blog', label: 'Approfondimenti' },
          ],
        },
      ]
    : [
        {
          title: 'Platform',
          links: [
            { href: '/platform', label: 'Overview' },
            { href: '/hospitals', label: 'Hospitals' },
            { href: '/staffing', label: 'Staffing agencies' },
            { href: '/integrations', label: 'Integrations' },
          ],
        },
        {
          title: 'Company',
          links: [
            { href: '/about', label: 'About' },
            { href: '/team', label: 'Leadership' },
            { href: '/pilot', label: 'Founding Hospital Partnership' },
            { href: '/careers', label: 'Careers' },
            { href: '/contact', label: 'Contact' },
          ],
        },
        {
          title: 'Resources',
          links: [
            { href: '/research', label: 'Research & evidence' },
            { href: '/security', label: 'Security & privacy' },
            { href: '/blog', label: 'Insights' },
          ],
        },
      ]

  return (
    <footer className="bg-void">
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1320px] px-6 py-16">
          <div className="grid gap-14 md:grid-cols-[1.2fr_2fr]">
            <div>
              <p className="font-sans text-3xl font-300 tracking-tight text-paper">MindMedix AI</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
                {isIt
                  ? 'Intelligenza decisionale per la gestione della forza lavoro ospedaliera.'
                  : 'Workforce decision intelligence for hospitals.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {columns.map((col) => (
                <div key={col.title}>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">{col.title}</p>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link href={t(l.href)} className="text-sm text-text-muted transition duration-fast ease-out hover:text-text">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <p className="text-sm text-text-faint">
            © {new Date().getFullYear()} {site.name}. {isIt ? 'Tutti i diritti riservati.' : 'All rights reserved.'}
          </p>
          <div className="flex gap-8">
            <Link href={t('/privacy')} className="text-sm text-text-muted hover:text-text">{isIt ? 'Privacy' : 'Privacy'}</Link>
            <Link href={t('/terms')} className="text-sm text-text-muted hover:text-text">{isIt ? 'Termini' : 'Terms'}</Link>
            <Link href={t('/security')} className="text-sm text-text-muted hover:text-text">{isIt ? 'Sicurezza' : 'Security'}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
