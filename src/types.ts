export type TemplateId =
  | 'classic'
  | 'modern'
  | 'creative'
  | 'minimal'
  | 'executive'
  | 'tech'
  | 'timeline'
  | 'bold'
  | 'academic'
  | 'clinical'
  | 'compact'
  | 'split'
  | 'monogram'
  | 'editorial'
  | 'metro'
  | 'pastel'
  | 'midnight'
  | 'rail'
  | 'banner'
  | 'ledger'

export type SectionId =
  | 'contact'
  | 'education'
  | 'skills'
  | 'languages'
  | 'summary'
  | 'experience'
  | 'certifications'
  | 'projects'

export type ResumeColors = {
  name: string
  text: string
  accent: string
  sidebar: string
  sections: Record<SectionId, string>
}

export type EducationItem = {
  id: string
  years: string
  school: string
  location: string
  details: string[]
}

export type ExperienceItem = {
  id: string
  company: string
  location: string
  dates: string
  role: string
  bullets: string[]
}

export type ProjectItem = {
  id: string
  name: string
  details: string[]
}

export type BiodataField = {
  id: string
  label: string
  value: string
}

export type BiodataSection = {
  id: string
  title: string
  fields: BiodataField[]
}

export type BiodataBorder = 'none' | 'single' | 'double' | 'thick'

export type BiodataTemplateId = 'classic' | 'floral'

export type BiodataDecoration = {
  id: string
  src: string
  x: number
  y: number
  size: number
  flipX: boolean
  flipY: boolean
  color: string
}

export type BiodataData = {
  template: BiodataTemplateId
  headerImage: string
  headerText: string
  photo: string
  pageColor: string
  border: BiodataBorder
  sections: BiodataSection[]
  decorations: BiodataDecoration[]
}

export type ResumeData = {
  name: string
  title: string
  photo: string
  phone: string
  email: string
  location: string
  website: string
  social: string
  summary: string
  education: EducationItem[]
  skills: string[]
  languages: string[]
  certifications: string[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
  colors: ResumeColors
}
