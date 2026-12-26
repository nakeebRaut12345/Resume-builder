import type { ReactNode } from 'react'
import type { BiodataSection } from '../types'

export function BiodataFieldRows({
  section,
  listClass,
  rowClass,
  labelClass,
  valueClass,
  colonClass,
}: {
  section: BiodataSection
  listClass: string
  rowClass: string
  labelClass: string
  valueClass: string
  colonClass: string
}) {
  const fields = section.fields.filter(
    (field) => field.label.trim() || field.value.trim(),
  )

  return (
    <div className={listClass}>
      {fields.map((field) => (
        <div className={rowClass} key={field.id}>
          <p className={labelClass}>{field.label}</p>
          <p className={valueClass}>
            <span className={colonClass}>:</span>
            {field.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export function BiodataHeader({
  image,
  text,
  imageClass,
  textClass,
  emptyTextFallback = null,
}: {
  image: string
  text: string
  imageClass: string
  textClass: string
  emptyTextFallback?: ReactNode
}) {
  return (
    <>
      {image ? (
        <div className="mb-2 flex justify-center">
          <img alt="" className={imageClass} src={image} />
        </div>
      ) : null}
      {text.trim() ? (
        <p className={textClass}>{text}</p>
      ) : (
        emptyTextFallback
      )}
    </>
  )
}
