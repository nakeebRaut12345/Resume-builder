import type { BiodataTemplateId } from '../types'
import type { BiodataTemplateProps } from './BiodataPage'
import { BiodataTemplate } from './BiodataTemplate'
import { BiodataTemplateFloral } from './BiodataTemplateFloral'

const biodataTemplates: Record<
  BiodataTemplateId,
  (props: BiodataTemplateProps) => ReturnType<typeof BiodataTemplate>
> = {
  classic: BiodataTemplate,
  floral: BiodataTemplateFloral,
}

export function BiodataSheet(props: BiodataTemplateProps) {
  const Template = biodataTemplates[props.data.template]
  return <Template {...props} />
}
