import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { clampDecorationPosition } from '../data/defaultBiodata'
import type { BiodataData, BiodataDecoration, BiodataSection } from '../types'
import { BiodataPageBorder } from './BiodataPageBorder'
import { TintedImage } from './TintedImage'

type Props = {
  data: BiodataData
  sheetId?: string
  interactive?: boolean
  onDecorationsChange?: (decorations: BiodataDecoration[]) => void
}

function FieldRows({ section }: { section: BiodataSection }) {
  const fields = section.fields.filter(
    (field) => field.label.trim() || field.value.trim(),
  )

  return (
    <div className="flex flex-col gap-[6px]">
      {fields.map((field) => (
        <div className="grid grid-cols-[132px_1fr] gap-2" key={field.id}>
          <p className="m-0 text-[13px] leading-[1.35] text-[#3d6ea8]">
            {field.label}
          </p>
          <p className="m-0 text-[13.5px] leading-[1.35] text-[#1f2430]">
            <span className="mr-2 text-[#3d6ea8]">:</span>
            {field.value}
          </p>
        </div>
      ))}
    </div>
  )
}

function SectionBlock({
  section,
  photo,
}: {
  section: BiodataSection
  photo?: string
}) {
  return (
    <section>
      <h2 className="mt-0 mb-3 border-b border-[#8fb4d8] pb-1 text-[16px] font-bold tracking-[0.08em] text-[#2f5f9a] uppercase">
        {section.title}
      </h2>
      {photo ? (
        <div className="grid grid-cols-[1fr_132px] gap-5">
          <FieldRows section={section} />
          <img
            alt=""
            className="h-[168px] w-[132px] object-cover object-[center_18%]"
            src={photo}
          />
        </div>
      ) : (
        <FieldRows section={section} />
      )}
    </section>
  )
}

export function BiodataTemplateFloral({
  data,
  sheetId = 'resume-sheet',
  interactive = false,
  onDecorationsChange,
}: Props) {
  const [firstSection, ...restSections] = data.sections
  const dataRef = useRef(data)

  useEffect(() => {
    dataRef.current = data
  }, [data])

  const moveDecoration = (
    event: ReactPointerEvent<HTMLImageElement>,
    decoration: BiodataDecoration,
  ) => {
    if (!interactive || !onDecorationsChange) return
    const sheet = event.currentTarget.closest('article')
    if (!(sheet instanceof HTMLElement)) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    const updateFromPointer = (clientX: number, clientY: number) => {
      const rect = sheet.getBoundingClientRect()
      const scaleX = rect.width / 794
      const scaleY = rect.height / 1123
      const next = clampDecorationPosition({
        size: decoration.size,
        x: (clientX - rect.left) / scaleX - decoration.size / 2,
        y: (clientY - rect.top) / scaleY - decoration.size / 2,
      })
      onDecorationsChange(
        dataRef.current.decorations.map((item) =>
          item.id === decoration.id ? { ...item, ...next } : item,
        ),
      )
    }

    const handleMove = (moveEvent: PointerEvent) => {
      updateFromPointer(moveEvent.clientX, moveEvent.clientY)
    }
    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
  }

  return (
    <article
      className="relative box-border h-[1123px] w-[794px] overflow-hidden px-[68px] pt-[96px] pb-[84px] font-clean text-[#1f2430] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={{ backgroundColor: data.pageColor || '#ffffff' }}
    >
      <BiodataPageBorder border={data.border || 'none'} color="#2f5f9a" />
      {data.decorations.map((decoration) => (
        <TintedImage
          alt=""
          className={`absolute z-[3] object-contain ${
            interactive
              ? 'cursor-grab active:cursor-grabbing'
              : 'pointer-events-none'
          }`}
          color={decoration.color}
          draggable={false}
          key={decoration.id}
          src={decoration.src}
          style={{
            left: decoration.x,
            top: decoration.y,
            width: decoration.size,
            height: decoration.size,
            transform:
              decoration.flipX || decoration.flipY
                ? `scale(${decoration.flipX ? -1 : 1}, ${decoration.flipY ? -1 : 1})`
                : undefined,
          }}
          onPointerDown={
            interactive
              ? (event) => moveDecoration(event, decoration)
              : undefined
          }
        />
      ))}

      <div className="relative z-[1] flex h-full flex-col">
        {data.headerImage ? (
          <div className="mb-2 flex justify-center">
            <img
              alt=""
              className="h-[64px] w-[64px] object-contain"
              src={data.headerImage}
            />
          </div>
        ) : null}
        {data.headerText.trim() ? (
          <p className="mt-0 mb-5 text-center text-[22px] font-bold tracking-[0.12em] text-[#2f5f9a]">
            {data.headerText}
          </p>
        ) : null}

        {firstSection ? (
          <div className="mb-8">
            <SectionBlock photo={data.photo} section={firstSection} />
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-x-8 gap-y-7">
          {restSections.map((section) => (
            <SectionBlock key={section.id} section={section} />
          ))}
        </div>
      </div>
    </article>
  )
}
