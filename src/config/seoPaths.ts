export const HOME_PATH = '/'
export const BIODATA_HOME_PATH = '/marriage-biodata'

export const resumeTemplateIds = [
  'classic',
  'modern',
  'creative',
  'minimal',
  'executive',
  'tech',
  'timeline',
  'bold',
  'academic',
  'clinical',
  'compact',
  'split',
  'monogram',
  'editorial',
  'metro',
  'pastel',
  'midnight',
  'rail',
  'banner',
  'ledger',
] as const

export const biodataTemplateIds = ['classic', 'floral'] as const

export function resumeEditorPath(id: string) {
  return `/resume/${id}`
}

export function biodataEditorPath(id: string) {
  return `/biodata/${id}`
}

export function seoPaths() {
  return [
    HOME_PATH,
    BIODATA_HOME_PATH,
    ...resumeTemplateIds.map((id) => resumeEditorPath(id)),
    ...biodataTemplateIds.map((id) => biodataEditorPath(id)),
  ]
}
