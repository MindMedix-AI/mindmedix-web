import Link from 'next/link'
import type { Job } from '@/lib/careers'
import { translations, type Locale } from '@/lib/translations'

export default function JobCard({ job, locale }: { job: Job; locale: Locale }) {
  const t = translations[locale].careers
  const employmentLabels = t.meta.employmentType as Record<string, string>
  const remoteLabels = t.meta.remote as Record<string, string>

  const employment = employmentLabels[job.employmentType] || job.employmentType
  const remote = job.remote ? remoteLabels[job.remote] : ''

  return (
    <Link
      href={`/${locale}/careers/${job.slug}`}
      className="group block rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-[#2d8cff]/40 hover:bg-white/[0.07] transition-all"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#2d8cff]">
          {job.department}
        </span>
        {job.remote === 'remote' && (
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {remote}
          </span>
        )}
      </div>

      <h3 className="text-xl font-semibold text-white group-hover:text-[#5cadff] transition-colors mb-2">
        {job.title}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-5">
        {job.summary}
      </p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
        <span>{job.location}</span>
        <span aria-hidden>·</span>
        <span>{employment}</span>
        {remote && job.remote !== 'remote' && (
          <>
            <span aria-hidden>·</span>
            <span>{remote}</span>
          </>
        )}
        {job.salaryRange && (
          <>
            <span aria-hidden>·</span>
            <span>{job.salaryRange}</span>
          </>
        )}
      </div>

      <span className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-[#2d8cff]">
        {t.viewRole}
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  )
}
