import type { BiodataBorder, BiodataTemplateId } from '../types'

export const biodataTemplateTheme: Record<
  BiodataTemplateId,
  {
    pageColor: string
    border: BiodataBorder
    borderColor: string
  }
> = {
  classic: {
    pageColor: '#f6e6c4',
    border: 'double',
    borderColor: '#8b5a2b',
  },
  floral: {
    pageColor: '#ffffff',
    border: 'none',
    borderColor: '#2f5f9a',
  },
}
