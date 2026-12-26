import type { ComponentType } from 'react'
import { ResumeTemplate } from '../components/ResumeTemplate'
import { ResumeTemplateEight } from '../components/ResumeTemplateEight'
import { ResumeTemplateEighteen } from '../components/ResumeTemplateEighteen'
import { ResumeTemplateEleven } from '../components/ResumeTemplateEleven'
import { ResumeTemplateFifteen } from '../components/ResumeTemplateFifteen'
import { ResumeTemplateFive } from '../components/ResumeTemplateFive'
import { ResumeTemplateFour } from '../components/ResumeTemplateFour'
import { ResumeTemplateFourteen } from '../components/ResumeTemplateFourteen'
import { ResumeTemplateNine } from '../components/ResumeTemplateNine'
import { ResumeTemplateNineteen } from '../components/ResumeTemplateNineteen'
import { ResumeTemplateSeven } from '../components/ResumeTemplateSeven'
import { ResumeTemplateSeventeen } from '../components/ResumeTemplateSeventeen'
import { ResumeTemplateSix } from '../components/ResumeTemplateSix'
import { ResumeTemplateSixteen } from '../components/ResumeTemplateSixteen'
import { ResumeTemplateTen } from '../components/ResumeTemplateTen'
import { ResumeTemplateTwenty } from '../components/ResumeTemplateTwenty'
import { ResumeTemplateThirteen } from '../components/ResumeTemplateThirteen'
import { ResumeTemplateThree } from '../components/ResumeTemplateThree'
import { ResumeTemplateTwelve } from '../components/ResumeTemplateTwelve'
import { ResumeTemplateTwo } from '../components/ResumeTemplateTwo'
import type { ResumeData, TemplateId } from '../types'
import {
  academicResume,
  bannerResume,
  boldResume,
  clinicalResume,
  compactResume,
  creativeResume,
  defaultResume,
  editorialResume,
  executiveResume,
  ledgerResume,
  metroResume,
  midnightResume,
  minimalResume,
  modernResume,
  monogramResume,
  pastelResume,
  railResume,
  splitResume,
  techResume,
  timelineResume,
} from './defaultResume'

export type TemplateDefinition = {
  id: TemplateId
  label: string
  title: string
  description: string
  previewId: string
  data: ResumeData
  Component: ComponentType<{ data: ResumeData; sheetId?: string }>
}

export const templates: TemplateDefinition[] = [
  {
    id: 'classic',
    label: 'Template 1',
    title: 'Template 1',
    description: 'Classic two-column resume with a clean header and sidebar.',
    previewId: 'preview-classic',
    data: defaultResume,
    Component: ResumeTemplate,
  },
  {
    id: 'modern',
    label: 'Template 2',
    title: 'Template 2',
    description:
      'Modern green sidebar resume with photo, skills, and work history.',
    previewId: 'preview-modern',
    data: modernResume,
    Component: ResumeTemplateTwo,
  },
  {
    id: 'creative',
    label: 'Template 3',
    title: 'Template 3',
    description:
      'Dark header resume with photo, skill tags, and project highlights.',
    previewId: 'preview-creative',
    data: creativeResume,
    Component: ResumeTemplateThree,
  },
  {
    id: 'minimal',
    label: 'Template 4',
    title: 'Template 4',
    description:
      'ATS-friendly single-column resume with clear headings and simple structure.',
    previewId: 'preview-minimal',
    data: minimalResume,
    Component: ResumeTemplateFour,
  },
  {
    id: 'executive',
    label: 'Template 5',
    title: 'Template 5',
    description:
      'Elegant executive resume with serif type, gold accents, and a leadership focus.',
    previewId: 'preview-executive',
    data: executiveResume,
    Component: ResumeTemplateFive,
  },
  {
    id: 'tech',
    label: 'Template 6',
    title: 'Template 6',
    description:
      'Developer resume with a dark sidebar, skill chips, and project highlights.',
    previewId: 'preview-tech',
    data: techResume,
    Component: ResumeTemplateSix,
  },
  {
    id: 'timeline',
    label: 'Template 7',
    title: 'Template 7',
    description:
      'Timeline resume that maps experience and education along a clear date rail.',
    previewId: 'preview-timeline',
    data: timelineResume,
    Component: ResumeTemplateSeven,
  },
  {
    id: 'bold',
    label: 'Template 8',
    title: 'Template 8',
    description:
      'Bold contemporary resume with a color bar, photo, and skill tags.',
    previewId: 'preview-bold',
    data: boldResume,
    Component: ResumeTemplateEight,
  },
  {
    id: 'academic',
    label: 'Template 9',
    title: 'Template 9',
    description:
      'Academic CV with serif type, education first, and room for selected work.',
    previewId: 'preview-academic',
    data: academicResume,
    Component: ResumeTemplateNine,
  },
  {
    id: 'clinical',
    label: 'Template 10',
    title: 'Template 10',
    description:
      'Clinical resume with a teal header, photo, and licenses up front.',
    previewId: 'preview-clinical',
    data: clinicalResume,
    Component: ResumeTemplateTen,
  },
  {
    id: 'compact',
    label: 'Template 11',
    title: 'Template 11',
    description:
      'Compact one-page resume that fits more roles without looking crowded.',
    previewId: 'preview-compact',
    data: compactResume,
    Component: ResumeTemplateEleven,
  },
  {
    id: 'split',
    label: 'Template 12',
    title: 'Template 12',
    description:
      'Split layout with a color sidebar for contact and skills.',
    previewId: 'preview-split',
    data: splitResume,
    Component: ResumeTemplateTwelve,
  },
  {
    id: 'monogram',
    label: 'Template 13',
    title: 'Template 13',
    description:
      'Monogram header with warm serif type for design and architecture roles.',
    previewId: 'preview-monogram',
    data: monogramResume,
    Component: ResumeTemplateThirteen,
  },
  {
    id: 'editorial',
    label: 'Template 14',
    title: 'Template 14',
    description:
      'Editorial layout with a large name and a magazine-style column.',
    previewId: 'preview-editorial',
    data: editorialResume,
    Component: ResumeTemplateFourteen,
  },
  {
    id: 'metro',
    label: 'Template 15',
    title: 'Template 15',
    description:
      'Analyst resume with a soft header and a clear skills column.',
    previewId: 'preview-metro',
    data: metroResume,
    Component: ResumeTemplateFifteen,
  },
  {
    id: 'pastel',
    label: 'Template 16',
    title: 'Template 16',
    description:
      'Soft card layout for people operations and modern office roles.',
    previewId: 'preview-pastel',
    data: pastelResume,
    Component: ResumeTemplateSixteen,
  },
  {
    id: 'midnight',
    label: 'Template 17',
    title: 'Template 17',
    description:
      'Dark header and gold accents for consulting and leadership roles.',
    previewId: 'preview-midnight',
    data: midnightResume,
    Component: ResumeTemplateSeventeen,
  },
  {
    id: 'rail',
    label: 'Template 18',
    title: 'Template 18',
    description:
      'Numbered sections with a side rail for legal and professional roles.',
    previewId: 'preview-rail',
    data: railResume,
    Component: ResumeTemplateEighteen,
  },
  {
    id: 'banner',
    label: 'Template 19',
    title: 'Template 19',
    description:
      'Banner header resume for product marketing, with skills set off to the side.',
    previewId: 'preview-banner',
    data: bannerResume,
    Component: ResumeTemplateNineteen,
  },
  {
    id: 'ledger',
    label: 'Template 20',
    title: 'Template 20',
    description:
      'Finance resume with a date column, navy rules, and a paper background.',
    previewId: 'preview-ledger',
    data: ledgerResume,
    Component: ResumeTemplateTwenty,
  },
]

export function templateById(id: TemplateId) {
  return templates.find((template) => template.id === id) ?? templates[0]
}
