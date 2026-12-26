import type { BiodataData, BiodataDecoration } from '../types'
import { BiodataTemplate } from './BiodataTemplate'
import { BiodataTemplateFloral } from './BiodataTemplateFloral'

type Props = {
  data: BiodataData
  sheetId?: string
  interactive?: boolean
  onDecorationsChange?: (decorations: BiodataDecoration[]) => void
}

export function BiodataSheet({
  data,
  sheetId,
  interactive,
  onDecorationsChange,
}: Props) {
  if (data.template === 'floral') {
    return (
      <BiodataTemplateFloral
        data={data}
        interactive={interactive}
        onDecorationsChange={onDecorationsChange}
        sheetId={sheetId}
      />
    )
  }

  return <BiodataTemplate data={data} sheetId={sheetId} />
}
