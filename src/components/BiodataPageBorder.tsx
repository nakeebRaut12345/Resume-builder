import type { BiodataBorder } from '../types'

export function BiodataPageBorder({
  border,
  color = '#8b5a2b',
}: {
  border: BiodataBorder
  color?: string
}) {
  if (border === 'none') return null

  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      {border === 'single' ? (
        <div
          className="absolute inset-[18px] border-[2px]"
          style={{ borderColor: color }}
        />
      ) : null}
      {border === 'thick' ? (
        <div
          className="absolute inset-[16px] border-[5px]"
          style={{ borderColor: color }}
        />
      ) : null}
      {border === 'double' ? (
        <>
          <div
            className="absolute inset-[16px] border-[2px]"
            style={{ borderColor: color }}
          />
          <div
            className="absolute inset-[22px] border"
            style={{ borderColor: color }}
          />
        </>
      ) : null}
    </div>
  )
}
