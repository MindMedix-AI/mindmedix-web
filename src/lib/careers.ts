import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const CONTENT_DIR = path.join(process.cwd(), 'content', 'careers')
const SUPPORTED_LOCALES = ['en', 'it']
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export interface Job {
  slug: string
  title: string
  department: string
  location: string
  employmentType: string
  remote?: string
  salaryRange?: string
  summary: string
  postedAt: string
  closingDate?: string
  active?: boolean
  responsibilities?: string[]
  requirements?: string[]
  niceToHave?: string[]
  benefits?: string[]
  hiringProcess?: string[]
  content: string
  locale: string
}

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return typeof value === 'string' ? value : ''
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.flatMap(item => {
    if (typeof item === 'string') return [item]
    if (item && typeof item === 'object') {
      return Object.entries(item as Record<string, unknown>).map(([key, val]) => `${key}: ${String(val)}`)
    }
    return []
  })
}

function isOpen(job: Pick<Job, 'active' | 'closingDate'>): boolean {
  if (job.active === false) return false
  if (!job.closingDate) return true
  const closing = new Date(job.closingDate)
  if (Number.isNaN(closing.getTime())) return true
  return closing.getTime() >= Date.now()
}

function readJobFile(dir: string, slug: string, locale: string): Job | null {
  for (const ext of ['.md', '.mdx']) {
    const filePath = path.join(dir, `${slug}${ext}`)
    if (!fs.existsSync(filePath)) continue
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title || slug,
      department: data.department || '',
      location: data.location || '',
      employmentType: data.employmentType || 'full-time',
      remote: data.remote,
      salaryRange: data.salaryRange,
      summary: data.summary || '',
      postedAt: toDateString(data.postedAt),
      closingDate: toDateString(data.closingDate) || undefined,
      active: data.active,
      responsibilities: toStringArray(data.responsibilities),
      requirements: toStringArray(data.requirements),
      niceToHave: toStringArray(data.niceToHave),
      benefits: toStringArray(data.benefits),
      hiringProcess: toStringArray(data.hiringProcess),
      content: content || '',
      locale,
    }
  }
  return null
}

export function getJobs(locale: string): Job[] {
  const dir = path.join(CONTENT_DIR, locale)
  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter(file => file.endsWith('.md') || file.endsWith('.mdx'))
    .map(file => {
      const slug = file.replace(/\.(mdx|md)$/, '')
      return readJobFile(dir, slug, locale)
    })
    .filter((job): job is Job => job !== null && isOpen(job))
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
}

export function getJob(slug: string, locale: string): Job | null {
  if (!SLUG_PATTERN.test(slug)) return null
  if (!SUPPORTED_LOCALES.includes(locale)) return null
  const dir = path.join(CONTENT_DIR, locale)
  if (!fs.existsSync(dir)) return null
  return readJobFile(dir, slug, locale)
}

export function getOpenJob(slug: string, locale: string): Job | null {
  const job = getJob(slug, locale)
  if (!job || !isOpen(job)) return null
  return job
}

export function getJobSlugs(): { slug: string; locale: string }[] {
  const slugs: { slug: string; locale: string }[] = []
  for (const locale of SUPPORTED_LOCALES) {
    const dir = path.join(CONTENT_DIR, locale)
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue
      const slug = file.replace(/\.(mdx|md)$/, '')
      if (!SLUG_PATTERN.test(slug)) continue
      const job = readJobFile(dir, slug, locale)
      if (job && isOpen(job)) slugs.push({ slug, locale })
    }
  }
  return slugs
}

export function getDepartments(jobs: Job[]): string[] {
  return Array.from(new Set(jobs.map(job => job.department).filter(Boolean)))
}
