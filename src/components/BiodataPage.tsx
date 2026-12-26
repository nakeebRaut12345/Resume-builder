import type { ReactNode } from 'react'
import { biodataTemplateTheme } from '../data/biodataTheme'
import type { BiodataData, BiodataDecoration } from '../types'
import { BiodataDecorations } from './BiodataDecorations'
import { BiodataPageBorder } from './BiodataPageBorder'

export type BiodataTemplateProps = {
  data: BiodataData
  sheetId?: string
  interactive?: boolean
  onDecorationsChange?: (decorations: BiodataDecoration[]) => void
}

export function BiodataPage({
  data,
  sheetId = 'resume-sheet',
  interactive = false,
  onDecorationsChange,
  className,
  children,
}: BiodataTemplateProps & {
  className: string
  children: ReactNode
}) {
  const theme = biodataTemplateTheme[data.template]

  return (
    <article
      className={`relative box-border h-[1123px] w-[794px] overflow-hidden shadow-[0_18px_40px_rgba(31,36,48,0.16)] ${className}`}
      id={sheetId}
      style={{ backgroundColor: data.pageColor || theme.pageColor }}
    >
      <BiodataPageBorder
        border={data.border || theme.border}
        color={theme.borderColor}
      />
      <BiodataDecorations
        data={data}
        interactive={interactive}
        onDecorationsChange={onDecorationsChange}
      />
      <div className="relative z-[1] flex h-full flex-col">{children}</div>
    </article>
  )
}
