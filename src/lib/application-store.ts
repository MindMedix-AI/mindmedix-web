import crypto from 'crypto'
import fs from 'fs/promises'
import path from 'path'
import { issueSignedToken, presignUrl, put } from '@vercel/blob'
import type { ValidatedApplication } from './careers-validation'

const SIGNED_URL_TTL_MS = 7 * 24 * 60 * 60 * 1000

export interface ApplicationRecord {
  id: string
  jobSlug: string
  locale: string
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
  portfolio: string
  coverLetter: string
  startDate: string
  workAuth: string
  cvPathname: string
  cvExtension: string
  cvOriginalName: string
  consentAt: string
  submittedAt: string
  ipHash: string
  userAgent: string
}

export interface StoredApplication {
  id: string
  year: number
  cvPathname: string
  recordPathname?: string
  cvSignedUrl?: string
  storage: 'blob' | 'local' | 'none'
}

function hasBlobStore(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)
}

function blobOptions(contentType: string) {
  return {
    access: 'private' as const,
    addRandomSuffix: false,
    contentType,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  }
}

async function createSignedCvUrl(pathname: string): Promise<string | undefined> {
  if (!hasBlobStore()) return undefined

  try {
    const validUntil = Date.now() + SIGNED_URL_TTL_MS
    const token = await issueSignedToken({
      pathname,
      operations: ['get'],
      validUntil,
    })
    const { presignedUrl } = await presignUrl(token, {
      access: 'private',
      operation: 'get',
      pathname,
      validUntil,
    })
    return presignedUrl
  } catch (err) {
    console.error('Unable to create signed CV URL:', err)
    return undefined
  }
}

async function storeLocally(
  id: string,
  year: number,
  cv: File,
  extension: string,
  record: ApplicationRecord
): Promise<StoredApplication> {
  const dir = path.join(process.cwd(), 'data', 'applications', String(year), id)
  await fs.mkdir(dir, { recursive: true })
  const cvPath = path.join(dir, `cv.${extension}`)
  const recordPath = path.join(dir, 'application.json')
  const relativeCvPath = path.relative(process.cwd(), cvPath)
  await fs.writeFile(cvPath, Buffer.from(await cv.arrayBuffer()))
  await fs.writeFile(
    recordPath,
    JSON.stringify({ ...record, cvPathname: relativeCvPath }, null, 2)
  )

  return {
    id,
    year,
    cvPathname: relativeCvPath,
    recordPathname: path.relative(process.cwd(), recordPath),
    storage: 'local',
  }
}

export async function storeApplication(
  data: ValidatedApplication,
  meta: { ipHash: string; userAgent: string }
): Promise<StoredApplication> {
  const id = crypto.randomUUID()
  const year = new Date().getUTCFullYear()
  const prefix = `applications/${year}/${id}`
  const cvPathname = `${prefix}/cv.${data.cvExtension}`
  const recordPathname = `${prefix}/application.json`
  const now = new Date().toISOString()

  const record: ApplicationRecord = {
    id,
    jobSlug: data.jobSlug,
    locale: data.locale,
    name: data.name,
    email: data.email,
    phone: data.phone,
    location: data.location,
    linkedin: data.linkedin,
    portfolio: data.portfolio,
    coverLetter: data.coverLetter,
    startDate: data.startDate,
    workAuth: data.workAuth,
    cvPathname,
    cvExtension: data.cvExtension,
    cvOriginalName: data.cv.name,
    consentAt: now,
    submittedAt: now,
    ipHash: meta.ipHash,
    userAgent: meta.userAgent.slice(0, 300),
  }

  if (hasBlobStore()) {
    try {
      await put(cvPathname, data.cv, blobOptions(data.cv.type || 'application/octet-stream'))
      await put(recordPathname, JSON.stringify(record, null, 2), blobOptions('application/json'))

      return {
        id,
        year,
        cvPathname,
        recordPathname,
        cvSignedUrl: await createSignedCvUrl(cvPathname),
        storage: 'blob',
      }
    } catch (err) {
      console.error('Blob storage failed, attempting local fallback:', err)
    }
  }

  if (!process.env.VERCEL) {
    try {
      return await storeLocally(id, year, data.cv, data.cvExtension, record)
    } catch (err) {
      console.error('Local storage fallback failed:', err)
    }
  }

  return { id, year, cvPathname, recordPathname, storage: 'none' }
}

export function hashIp(ip: string): string {
  const salt = process.env.APPLICATION_HASH_SALT || 'mindmedix-careers'
  return crypto.createHash('sha256').update(`${salt}:${ip}`).digest('hex')
}
