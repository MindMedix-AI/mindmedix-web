export const MAX_CV_BYTES = 4 * 1024 * 1024
export const MAX_COVER_LETTER_LENGTH = 5000

export type CvExtension = 'pdf' | 'doc' | 'docx'

export interface ValidatedApplication {
  jobSlug: string
  locale: 'en' | 'it'
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
  portfolio: string
  coverLetter: string
  startDate: string
  workAuth: string
  cv: File
  cvExtension: CvExtension
}

export type ValidationResult =
  | { ok: true; data: ValidatedApplication }
  | { ok: false; errors: string[] }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+0-9().\s-]{6,30}$/
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

function cleanText(value: FormDataEntryValue | null, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.replace(CONTROL_CHARS, '').trim().slice(0, maxLength)
}

function cleanUrl(value: FormDataEntryValue | null, maxLength = 300): string {
  const raw = cleanText(value, maxLength)
  if (!raw) return ''

  const withProtocol = /^https?:\/\//i.test(raw)
    ? raw
    : /^[\w.-]+\.[a-z]{2,}(?:\/|$)/i.test(raw)
      ? `https://${raw}`
      : ''

  if (!withProtocol) return ''

  try {
    const url = new URL(withProtocol)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return ''
    return url.toString()
  } catch {
    return ''
  }
}

export function getCvExtension(filename: string): CvExtension | null {
  const extension = filename.split('.').pop()?.toLowerCase()
  if (extension === 'pdf' || extension === 'doc' || extension === 'docx') {
    return extension
  }
  return null
}

export async function detectCvExtension(file: File): Promise<CvExtension | null> {
  const bytes = Buffer.from(await file.slice(0, 8).arrayBuffer())

  if (bytes.length >= 4 && bytes.subarray(0, 4).toString('latin1') === '%PDF') {
    return 'pdf'
  }

  if (
    bytes.length >= 8 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0 &&
    bytes[4] === 0xa1 &&
    bytes[5] === 0xb1 &&
    bytes[6] === 0x1a &&
    bytes[7] === 0xe1
  ) {
    return 'doc'
  }

  if (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    bytes[2] === 0x03 &&
    bytes[3] === 0x04
  ) {
    return 'docx'
  }

  return null
}

export async function validateApplication(form: FormData): Promise<ValidationResult> {
  const errors: string[] = []

  const jobSlug = cleanText(form.get('jobSlug'), 120)
  const localeValue = cleanText(form.get('locale'), 5)
  const name = cleanText(form.get('name'), 120)
  const email = cleanText(form.get('email'), 254).toLowerCase()
  const phone = cleanText(form.get('phone'), 30)
  const location = cleanText(form.get('location'), 120)
  const linkedin = cleanUrl(form.get('linkedin'))
  const portfolio = cleanUrl(form.get('portfolio'))
  const coverLetter = cleanText(form.get('coverLetter'), MAX_COVER_LETTER_LENGTH)
  const startDate = cleanText(form.get('startDate'), 40)
  const workAuth = cleanText(form.get('workAuth'), 300)
  const consent = cleanText(form.get('consent'), 10)

  if (!jobSlug) errors.push('Job reference is missing.')
  if (localeValue !== 'en' && localeValue !== 'it') errors.push('Invalid language.')
  if (!name) errors.push('Full name is required.')
  if (!email || !EMAIL_PATTERN.test(email)) errors.push('A valid email address is required.')
  if (phone && !PHONE_PATTERN.test(phone)) errors.push('Phone number format is invalid.')
  if (consent !== 'true' && consent !== 'on' && consent !== '1') {
    errors.push('Consent to the candidate privacy notice is required.')
  }

  const cvEntry = form.get('cv')
  if (!cvEntry || typeof cvEntry === 'string') {
    errors.push('A CV file is required.')
    return { ok: false, errors }
  }

  const cv = cvEntry as File
  if (cv.size === 0) errors.push('The uploaded CV is empty.')
  if (cv.size > MAX_CV_BYTES) errors.push('The CV must be 4 MB or smaller.')

  const extension = getCvExtension(cv.name)
  if (!extension) {
    errors.push('The CV must be a PDF, DOC, or DOCX file.')
  } else {
    const detected = await detectCvExtension(cv)
    if (!detected || detected !== extension) {
      errors.push('The CV file content does not match its extension.')
    }
  }

  if (errors.length > 0 || !extension) return { ok: false, errors }

  return {
    ok: true,
    data: {
      jobSlug,
      locale: localeValue as 'en' | 'it',
      name,
      email,
      phone,
      location,
      linkedin,
      portfolio,
      coverLetter,
      startDate,
      workAuth,
      cv,
      cvExtension: extension,
    },
  }
}
