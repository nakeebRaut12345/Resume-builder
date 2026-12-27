export {
  biodataEditorPath,
  biodataTemplateIds,
  BIODATA_HOME_PATH,
  HOME_PATH,
  resumeEditorPath,
  resumeTemplateIds,
  seoPaths,
} from './seoPaths'

export const SITE_NAME = 'Resume & Biodata Builder'

export const HOME_TITLE =
  'Free Resume Builder & Free Biodata Builder | PDF Download'
export const HOME_DESCRIPTION =
  'Build a free resume or free biodata online. Use this free resume builder and biodata builder to edit a template and download a PDF. No login required, and your personal data stays with you.'

export const BIODATA_HOME_TITLE =
  'Free Biodata Builder | Marriage Biodata Maker PDF'
export const BIODATA_HOME_DESCRIPTION =
  'Make a free biodata online with this biodata builder. Choose a classic or floral marriage biodata template, add personal and family details, and download a PDF. No account needed.'

export const faqItems = [
  {
    question: 'Is this resume builder free?',
    answer:
      'Yes. You can build a free resume or free biodata and download a PDF. An optional tip is shown at download if you want to support the site.',
  },
  {
    question: 'Do I need to sign in or share my Gmail?',
    answer:
      'No. You can build and download without an account, email address, or login.',
  },
  {
    question: 'Do you save my personal data?',
    answer:
      'No. Your details stay in your browser. This builder does not store your resume or biodata on a server.',
  },
  {
    question: 'Can I make a free biodata?',
    answer:
      'Yes. This biodata builder lets you open Marriage Biodata, choose the classic or floral template, add personal and family details, then download a PDF.',
  },
  {
    question: 'Can I download my resume as a PDF?',
    answer:
      'Yes. After you edit a template, use Download PDF to save an A4 file.',
  },
] as const

export function configuredSiteUrl() {
  const value = import.meta.env.VITE_SITE_URL
  return typeof value === 'string' ? value.replace(/\/$/, '') : ''
}

export function absoluteUrl(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  const configured = configuredSiteUrl()
  if (configured) return `${configured}${normalized === '/' ? '/' : normalized}`
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${normalized === '/' ? '/' : normalized}`
  }
  return normalized
}
