import type {
  BiodataData,
  BiodataDecoration,
  BiodataField,
  BiodataSection,
  BiodataTemplateId,
} from '../types'
import { biodataTemplateTheme } from './biodataTheme'
import { createId } from './defaultResume'

export const BIODATA_SHEET_WIDTH = 794
export const BIODATA_SHEET_HEIGHT = 1123
export const DEFAULT_DECORATION_SIZE = 210
export const DEFAULT_DECORATION_COLOR = '#b4a172'

export const biodataCornerImages = [
  {
    id: 'flourish-gold',
    label: 'Gold flourish',
    src: '/biodata-corner-flourish-gold.png?v=3',
  },
  {
    id: 'vine-gold',
    label: 'Gold vine',
    src: '/biodata-corner-vine-gold.png?v=3',
  },
  {
    id: 'scroll-gold',
    label: 'Gold scroll',
    src: '/biodata-corner-scroll-gold.png?v=3',
  },
] as const

function field(label: string, value: string): BiodataField {
  return { id: createId('field'), label, value }
}

function section(title: string, fields: Array<[string, string]>): BiodataSection {
  return {
    id: createId('section'),
    title,
    fields: fields.map(([label, value]) => field(label, value)),
  }
}

export function createBiodataField(label = '', value = ''): BiodataField {
  return field(label, value)
}

export function createBiodataSection(title = 'New Section'): BiodataSection {
  return {
    id: createId('section'),
    title,
    fields: [createBiodataField('New Detail', '')],
  }
}

export function createBiodataDecoration(
  src: string,
  patch: Partial<BiodataDecoration> = {},
): BiodataDecoration {
  return {
    id: createId('decor'),
    src,
    x: 282,
    y: 446,
    size: DEFAULT_DECORATION_SIZE,
    flipX: false,
    flipY: false,
    color: '',
    ...patch,
  }
}

export function clampDecorationPosition(
  decoration: Pick<BiodataDecoration, 'x' | 'y' | 'size'>,
) {
  const maxX = BIODATA_SHEET_WIDTH - decoration.size
  const maxY = BIODATA_SHEET_HEIGHT - decoration.size
  return {
    x: Math.min(Math.max(decoration.x, -decoration.size * 0.35), maxX + decoration.size * 0.35),
    y: Math.min(Math.max(decoration.y, -decoration.size * 0.35), maxY + decoration.size * 0.35),
  }
}

export function mirrorBiodataDecoration(
  decoration: BiodataDecoration,
  axis: 'horizontal' | 'vertical',
): BiodataDecoration {
  const mirrored =
    axis === 'horizontal'
      ? {
          ...decoration,
          x: BIODATA_SHEET_WIDTH - decoration.x - decoration.size,
          flipX: !decoration.flipX,
        }
      : {
          ...decoration,
          y: BIODATA_SHEET_HEIGHT - decoration.y - decoration.size,
          flipY: !decoration.flipY,
        }

  const { id: _id, ...rest } = mirrored
  return createBiodataDecoration(decoration.src, {
    ...rest,
    ...clampDecorationPosition(mirrored),
  })
}

export function decorationFlipTransform(
  decoration: Pick<BiodataDecoration, 'flipX' | 'flipY'>,
) {
  if (!decoration.flipX && !decoration.flipY) return undefined
  return `scale(${decoration.flipX ? -1 : 1}, ${decoration.flipY ? -1 : 1})`
}

export function hasMirroredDecoration(
  decorations: BiodataDecoration[],
  decoration: BiodataDecoration,
  axis: 'horizontal' | 'vertical',
) {
  const mirrored = mirrorBiodataDecoration(decoration, axis)
  return decorations.some(
    (item) =>
      item.src === mirrored.src &&
      item.size === mirrored.size &&
      item.flipX === mirrored.flipX &&
      item.flipY === mirrored.flipY &&
      (item.color || '') === (mirrored.color || '') &&
      Math.abs(item.x - mirrored.x) < 1 &&
      Math.abs(item.y - mirrored.y) < 1,
  )
}

function classicSections(): BiodataSection[] {
  return [
    section('Personal Details', [
      ['Full Name', 'Ananya Rao'],
      ['Date Of Birth', '14-08-1996'],
      ['Time Of Birth', '6:40 AM'],
      ['Place Of Birth', 'Pune, Maharashtra'],
      ['Mother Tongue', 'Marathi'],
      ['Religion', 'Hindu'],
      ['Caste', 'Maratha'],
      ['Gotra', 'Kashyap'],
      ['Nakshatra', 'Rohini'],
      ['Rashi', 'Vrishabh (Taurus)'],
      ['Manglik', 'No'],
      ['Height', '165 cm'],
      ['Education', 'B.E. Computer Science'],
      ['Job/Occupation', 'Software Engineer'],
      ['Annual Income', '12 LPA'],
    ]),
    section('Family Details', [
      ["Father's Name", 'Suresh Rao'],
      ["Father's Occupation", 'Retired Bank Manager'],
      ["Mother's Name", 'Meera Rao'],
      ["Mother's Occupation", 'Teacher'],
    ]),
    section('Contact Details', [
      ['Contact Person', 'Suresh Rao'],
      ['Contact Number', '9876543210'],
      ['Residential Address', '12, Lake View Road, Pune, Maharashtra'],
    ]),
  ]
}

function floralSections(): BiodataSection[] {
  return [
    section('Personal Details', [
      ['Full Name', 'Arjun Mehta'],
      ['Date Of Birth', '12-03-1995'],
      ['Time Of Birth', '10:20 AM'],
      ['Place Of Birth', 'Ahmedabad, Gujarat'],
      ['Mother Tongue', 'Gujarati'],
      ['Religion', 'Hindu'],
      ['Caste', 'Patel'],
      ['Gotra', 'Bharadwaj'],
      ['Nakshatra', 'Hasta'],
      ['Rashi', 'Kanya (Virgo)'],
      ['Manglik', 'No'],
      ['Height', '178 cm'],
      ['Education', 'B.Tech Mechanical'],
      ['Job/Occupation', 'Product Manager'],
      ['Annual Income', '18 LPA'],
    ]),
    section('Family Details', [
      ["Father's Name", 'Rajesh Mehta'],
      ["Father's Occupation", 'Business Owner'],
      ["Mother's Name", 'Kavita Mehta'],
      ["Mother's Occupation", 'Homemaker'],
      ['Siblings', 'One younger sister'],
    ]),
    section('Contact Details', [
      ['Contact Person', 'Rajesh Mehta'],
      ['Contact Number', '9123456780'],
      ['Residential Address', '24, Garden Enclave, Ahmedabad, Gujarat'],
    ]),
  ]
}

export function defaultBiodata(
  template: BiodataTemplateId = 'classic',
): BiodataData {
  if (template === 'floral') {
    return {
      template: 'floral',
      headerImage: '',
      headerText: '',
      photo: '/biodata-photo-floral.png',
      pageColor: biodataTemplateTheme.floral.pageColor,
      border: biodataTemplateTheme.floral.border,
      sections: floralSections(),
      decorations: [
        createBiodataDecoration(biodataCornerImages[0].src, { x: -8, y: -8 }),
      ],
    }
  }

  return {
    template: 'classic',
    headerImage: '/biodata-header.svg',
    headerText: '|| Shree Ganeshaya Namah ||',
    photo: '/biodata-photo.png',
    pageColor: biodataTemplateTheme.classic.pageColor,
    border: biodataTemplateTheme.classic.border,
    sections: classicSections(),
    decorations: [],
  }
}

export function biodataFullName(data: BiodataData) {
  for (const sectionItem of data.sections) {
    const match = sectionItem.fields.find(
      (item) => item.label.trim().toLowerCase() === 'full name' && item.value.trim(),
    )
    if (match) return match.value.trim()
  }
  return ''
}
