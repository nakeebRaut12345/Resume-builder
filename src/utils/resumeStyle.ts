import type { CSSProperties } from 'react'
import type { ResumeColors, SectionId } from '../types'

export function resumeThemeStyle(colors: ResumeColors): CSSProperties {
  return {
    '--name-color': colors.name,
    '--text-color': colors.text,
    '--accent-color': colors.accent,
    '--sidebar-color': colors.sidebar,
  } as CSSProperties
}

export function sectionStyle(colors: ResumeColors, section: SectionId): CSSProperties {
  return {
    '--section-color': colors.sections[section],
  } as CSSProperties
}
