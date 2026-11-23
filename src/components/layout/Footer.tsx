'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { site } from '@/content/site'

const columns = [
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
      { href: '/pilot', label: 'Pilot programme' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/research', label: 'Research & evidence' },
      { href: '/security', label: 'Security & compliance' },
      { href: '/blog', label: 'Insights' },
    ],
  },
]

export default function Footer() {
  const { locale } = useLanguage()
  const t = (path: string) => `/${locale}${path}`

  return (
    <footer className="bg-void">
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1320px] px-6 py-16">
          <div className="grid gap-14 md:grid-cols-[1.2fr_2fr]">
            <div>
              <p className="font-sans text-3xl font-300 tracking-tight text-paper">MindMedix AI</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
                Hospital workforce intelligence &amp; orchestration platform for European hospitals.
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
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href={t('/privacy')} className="text-sm text-text-muted hover:text-text">Privacy</Link>
            <Link href={t('/terms')} className="text-sm text-text-muted hover:text-text">Terms</Link>
            <Link href={t('/security')} className="text-sm text-text-muted hover:text-text">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
