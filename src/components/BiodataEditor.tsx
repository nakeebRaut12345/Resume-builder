import { useState, type ReactNode } from 'react'
import {
  biodataCornerImages,
  clampDecorationPosition,
  createBiodataDecoration,
  createBiodataField,
  createBiodataSection,
  DEFAULT_DECORATION_COLOR,
  DEFAULT_DECORATION_SIZE,
  hasMirroredDecoration,
  mirrorBiodataDecoration,
} from '../data/defaultBiodata'
import { TintedImage } from './TintedImage'
import type {
  BiodataBorder,
  BiodataData,
  BiodataDecoration,
  BiodataField,
  BiodataSection,
} from '../types'

type BiodataEditorProps = {
  data: BiodataData
  onChange: (next: BiodataData) => void
}

const fieldClass = 'mb-2.5 flex flex-col gap-1.5 text-[13px] text-[#4b5563]'
const inputClass =
  'glass-input w-full rounded-2xl px-2.5 py-[9px] text-[#1f2430] outline-none'
const colorPickClass =
  'mb-0 flex flex-row items-center justify-between gap-2 text-[13px] text-[#4b5563]'
const colorInputClass =
  'glass-input h-8 w-[42px] cursor-pointer rounded-xl p-0.5'
const addButtonClass =
  'glass-btn-primary cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold text-white'
const ghostButtonClass = 'cursor-pointer bg-transparent p-0 text-[#9b3d3d]'
const cardClass = 'glass mb-3 rounded-[18px] p-3'
const removeIconClass =
  'glass-btn-primary inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-white'

const borderOptions: Array<{ id: BiodataBorder; label: string }> = [
  { id: 'none', label: 'None' },
  { id: 'single', label: 'Single' },
  { id: 'double', label: 'Double' },
  { id: 'thick', label: 'Thick' },
]

function BorderPreview({
  border,
  pageColor,
  borderColor,
}: {
  border: BiodataBorder
  pageColor: string
  borderColor: string
}) {
  return (
    <span
      className="relative block h-10 w-full rounded-md"
      style={{ backgroundColor: pageColor }}
    >
      {border === 'single' ? (
        <span
          className="absolute inset-[5px] border-2"
          style={{ borderColor }}
        />
      ) : null}
      {border === 'double' ? (
        <>
          <span
            className="absolute inset-[4px] border-2"
            style={{ borderColor }}
          />
          <span
            className="absolute inset-[8px] border"
            style={{ borderColor }}
          />
        </>
      ) : null}
      {border === 'thick' ? (
        <span
          className="absolute inset-[5px] border-[3px]"
          style={{ borderColor }}
        />
      ) : null}
    </span>
  )
}

function RemoveIconButton({
  label,
  onClick,
  className = '',
}: {
  label: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`${removeIconClass} ${className}`.trim()}
      onClick={onClick}
    >
      <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 16 16">
        <path
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    </button>
  )
}

function readImageFile(file: File, onLoad: (value: string) => void) {
  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result)
  }
  reader.readAsDataURL(file)
}

function EditorSection({
  title,
  open,
  onToggle,
  actions,
  children,
}: {
  title: string
  open: boolean
  onToggle: () => void
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="glass rounded-[18px] px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 bg-transparent p-0 text-left"
          aria-expanded={open}
          onClick={onToggle}
        >
          <span
            aria-hidden="true"
            className={`inline-block text-[11px] text-[#3b4252] transition-transform ${
              open ? 'rotate-90' : ''
            }`}
          >
            ▸
          </span>
          <h2 className="m-0 truncate text-sm font-bold tracking-[0.08em] text-[#3b4252] uppercase">
            {title}
          </h2>
        </button>
        {actions ? (
          <div className="flex shrink-0 items-center gap-1.5">{actions}</div>
        ) : null}
      </div>
      {open ? <div className="mt-3">{children}</div> : null}
    </section>
  )
}

export function BiodataEditor({ data, onChange }: BiodataEditorProps) {
  const [pageOpen, setPageOpen] = useState(true)
  const [imagesOpen, setImagesOpen] = useState(true)
  const [decorOpen, setDecorOpen] = useState(true)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})
  const [resizeAll, setResizeAll] = useState(false)
  const [colorAll, setColorAll] = useState(false)

  const setDecorations = (decorations: BiodataDecoration[]) => {
    onChange({ ...data, decorations })
  }

  const updateDecoration = (
    id: string,
    patch: Partial<BiodataDecoration>,
  ) => {
    setDecorations(
      data.decorations.map((item) => {
        if (item.id !== id) return item
        const next = { ...item, ...patch }
        return { ...next, ...clampDecorationPosition(next) }
      }),
    )
  }

  const mirrorDecoration = (
    decoration: BiodataDecoration,
    axis: 'horizontal' | 'vertical',
  ) => {
    if (hasMirroredDecoration(data.decorations, decoration, axis)) return
    const mirrored = mirrorBiodataDecoration(decoration, axis)
    const index = data.decorations.findIndex((item) => item.id === decoration.id)
    const next = [...data.decorations]
    next.splice(index + 1, 0, mirrored)
    setDecorations(next)
  }

  const sharedDecorationSize =
    data.decorations[0]?.size ?? DEFAULT_DECORATION_SIZE
  const sharedDecorationColor = data.decorations[0]?.color ?? ''

  const setAllDecorationSizes = (size: number) => {
    setDecorations(
      data.decorations.map((item) => {
        const next = { ...item, size }
        return { ...next, ...clampDecorationPosition(next) }
      }),
    )
  }

  const toggleResizeAll = (checked: boolean) => {
    setResizeAll(checked)
    if (checked) setAllDecorationSizes(DEFAULT_DECORATION_SIZE)
  }

  const setAllDecorationColors = (color: string) => {
    setDecorations(data.decorations.map((item) => ({ ...item, color })))
  }

  const toggleColorAll = (checked: boolean) => {
    setColorAll(checked)
    if (checked) setAllDecorationColors(sharedDecorationColor)
  }

  const addDecoration = (src: string, patch: Partial<BiodataDecoration> = {}) => {
    setDecorations([
      ...data.decorations,
      createBiodataDecoration(src, {
        size: resizeAll ? sharedDecorationSize : DEFAULT_DECORATION_SIZE,
        color: colorAll ? sharedDecorationColor : '',
        ...patch,
      }),
    ])
  }

  const setSection = (id: string, patch: Partial<BiodataSection>) => {
    onChange({
      ...data,
      sections: data.sections.map((section) =>
        section.id === id ? { ...section, ...patch } : section,
      ),
    })
  }

  const setField = (
    sectionId: string,
    fieldId: string,
    patch: Partial<BiodataField>,
  ) => {
    const section = data.sections.find((item) => item.id === sectionId)
    if (!section) return
    setSection(sectionId, {
      fields: section.fields.map((field) =>
        field.id === fieldId ? { ...field, ...patch } : field,
      ),
    })
  }

  return (
    <form
      className="flex flex-col gap-3 p-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <EditorSection
        title="Page"
        open={pageOpen}
        onToggle={() => setPageOpen((open) => !open)}
      >
        <label className={colorPickClass}>
          Page color
          <input
            className={colorInputClass}
            type="color"
            value={data.pageColor || '#f6e6c4'}
            onChange={(event) =>
              onChange({ ...data, pageColor: event.target.value })
            }
          />
        </label>
        <p className="mt-3 mb-2 text-[13px] text-[#4b5563]">Border</p>
        <div className="grid grid-cols-2 gap-2">
          {borderOptions.map((option) => {
            const selected =
              (data.border || (data.template === 'floral' ? 'none' : 'double')) ===
              option.id
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                className={`cursor-pointer rounded-2xl p-2 text-left ${
                  selected ? 'glass-btn-primary text-white' : 'glass-btn text-[#1f2430]'
                }`}
                onClick={() => onChange({ ...data, border: option.id })}
              >
                <BorderPreview
                  border={option.id}
                  pageColor={data.pageColor || (data.template === 'floral' ? '#ffffff' : '#f6e6c4')}
                  borderColor={data.template === 'floral' ? '#2f5f9a' : '#8b5a2b'}
                />
                <span className="mt-1.5 block text-center text-[12px] font-semibold">
                  {option.label}
                </span>
              </button>
            )
          })}
        </div>
      </EditorSection>

      <EditorSection
        title="Images"
        open={imagesOpen}
        onToggle={() => setImagesOpen((open) => !open)}
      >
        <label className={fieldClass}>
          Header image
          <input
            className={inputClass}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              readImageFile(file, (headerImage) =>
                onChange({ ...data, headerImage }),
              )
            }}
          />
        </label>
        {data.headerImage ? (
          <button
            type="button"
            className={`${ghostButtonClass} mb-3`}
            onClick={() => onChange({ ...data, headerImage: '' })}
          >
            Remove header image
          </button>
        ) : null}
        <label className={fieldClass}>
          Header text
          <input
            className={inputClass}
            value={data.headerText}
            onChange={(event) =>
              onChange({ ...data, headerText: event.target.value })
            }
          />
        </label>
        <label className={fieldClass}>
          Photo
          <input
            className={inputClass}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              readImageFile(file, (photo) => onChange({ ...data, photo }))
            }}
          />
        </label>
        {data.photo ? (
          <button
            type="button"
            className={ghostButtonClass}
            onClick={() => onChange({ ...data, photo: '' })}
          >
            Remove photo
          </button>
        ) : null}
      </EditorSection>

      {data.template === 'floral' ? (
        <EditorSection
          title="Add image"
          open={decorOpen}
          onToggle={() => setDecorOpen((open) => !open)}
        >
          <p className="mt-0 mb-2 text-[13px] text-[#4b5563]">
            Add one corner, then mirror it horizontally or vertically to place
            the matching corner. You can also flip, resize, recolor, and drag it.
          </p>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {biodataCornerImages.map((item) => (
              <button
                key={item.id}
                type="button"
                className="glass-btn cursor-pointer rounded-2xl p-2 text-[#1f2430]"
                onClick={() => addDecoration(item.src, { x: -8, y: -8 })}
              >
                <TintedImage
                  alt=""
                  className="mx-auto h-14 w-14 object-contain"
                  src={item.src}
                />
                <span className="mt-1 block text-center text-[11px] font-semibold">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
          <label className={fieldClass}>
            Image
            <input
              className={inputClass}
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file) return
                readImageFile(file, (src) => {
                  addDecoration(src)
                })
                event.target.value = ''
              }}
            />
          </label>
          <label className="mb-3 flex cursor-pointer items-center gap-2 text-[13px] text-[#1f2430]">
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer accent-[#3b4252]"
              checked={resizeAll}
              onChange={(event) => toggleResizeAll(event.target.checked)}
            />
            Resize all images together
          </label>
          <label className="mb-3 flex cursor-pointer items-center gap-2 text-[13px] text-[#1f2430]">
            <input
              type="checkbox"
              className="h-4 w-4 cursor-pointer accent-[#3b4252]"
              checked={colorAll}
              onChange={(event) => toggleColorAll(event.target.checked)}
            />
            Color all images together
          </label>
          {data.decorations.map((decoration, index) => (
            <div className={`${cardClass} relative`} key={decoration.id}>
              <RemoveIconButton
                className="absolute top-2 right-2"
                label="Remove image"
                onClick={() =>
                  setDecorations(
                    data.decorations.filter((item) => item.id !== decoration.id),
                  )
                }
              />
              <div className="mb-2 flex items-center gap-2 pr-8">
                <TintedImage
                  alt=""
                  className="h-12 w-12 object-contain"
                  color={decoration.color}
                  src={decoration.src}
                  style={{
                    transform: `scale(${decoration.flipX ? -1 : 1}, ${
                      decoration.flipY ? -1 : 1
                    })`,
                  }}
                />
                <p className="m-0 text-[13px] font-semibold text-[#1f2430]">
                  Image {index + 1}
                </p>
              </div>
              <div className="mb-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="glass-btn cursor-pointer rounded-full px-2.5 py-1.5 text-[12px] font-semibold text-[#1f2430]"
                  onClick={() => mirrorDecoration(decoration, 'horizontal')}
                >
                  Mirror horizontal
                </button>
                <button
                  type="button"
                  className="glass-btn cursor-pointer rounded-full px-2.5 py-1.5 text-[12px] font-semibold text-[#1f2430]"
                  onClick={() => mirrorDecoration(decoration, 'vertical')}
                >
                  Mirror vertical
                </button>
                <button
                  type="button"
                  aria-pressed={decoration.flipX}
                  className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[12px] font-semibold ${
                    decoration.flipX
                      ? 'glass-btn-primary text-white'
                      : 'glass-btn text-[#1f2430]'
                  }`}
                  onClick={() =>
                    updateDecoration(decoration.id, { flipX: !decoration.flipX })
                  }
                >
                  Flip horizontal
                </button>
                <button
                  type="button"
                  aria-pressed={decoration.flipY}
                  className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[12px] font-semibold ${
                    decoration.flipY
                      ? 'glass-btn-primary text-white'
                      : 'glass-btn text-[#1f2430]'
                  }`}
                  onClick={() =>
                    updateDecoration(decoration.id, { flipY: !decoration.flipY })
                  }
                >
                  Flip vertical
                </button>
              </div>
              <label className={`${colorPickClass} mb-2.5`}>
                Color
                <input
                  className={colorInputClass}
                  type="color"
                  value={decoration.color || DEFAULT_DECORATION_COLOR}
                  onChange={(event) => {
                    const color = event.target.value
                    if (colorAll) setAllDecorationColors(color)
                    else updateDecoration(decoration.id, { color })
                  }}
                />
              </label>
              <label className={fieldClass}>
                Size
                <input
                  className="w-full"
                  type="range"
                  min={80}
                  max={340}
                  value={decoration.size}
                  onChange={(event) => {
                    const size = Number(event.target.value)
                    if (resizeAll) setAllDecorationSizes(size)
                    else updateDecoration(decoration.id, { size })
                  }}
                />
              </label>
            </div>
          ))}
        </EditorSection>
      ) : null}

      {data.sections.map((section) => {
        const open = openSections[section.id] ?? true
        return (
          <EditorSection
            key={section.id}
            title={section.title || 'Section'}
            open={open}
            onToggle={() =>
              setOpenSections((current) => ({
                ...current,
                [section.id]: !open,
              }))
            }
            actions={
              <>
                <button
                  type="button"
                  className={addButtonClass}
                  onClick={() =>
                    setSection(section.id, {
                      fields: [...section.fields, createBiodataField()],
                    })
                  }
                >
                  Add
                </button>
                <RemoveIconButton
                  label="Remove section"
                  onClick={() =>
                    onChange({
                      ...data,
                      sections: data.sections.filter(
                        (item) => item.id !== section.id,
                      ),
                    })
                  }
                />
              </>
            }
          >
            <label className={fieldClass}>
              Section title
              <input
                className={inputClass}
                value={section.title}
                onChange={(event) =>
                  setSection(section.id, { title: event.target.value })
                }
              />
            </label>
            {section.fields.map((field) => (
              <div className={`${cardClass} relative`} key={field.id}>
                <RemoveIconButton
                  className="absolute top-2 right-2"
                  label="Remove key"
                  onClick={() =>
                    setSection(section.id, {
                      fields: section.fields.filter(
                        (item) => item.id !== field.id,
                      ),
                    })
                  }
                />
                <label className={fieldClass}>
                  Key
                  <input
                    className={inputClass}
                    value={field.label}
                    onChange={(event) =>
                      setField(section.id, field.id, {
                        label: event.target.value,
                      })
                    }
                  />
                </label>
                <label className={fieldClass}>
                  Value
                  <input
                    className={inputClass}
                    value={field.value}
                    onChange={(event) =>
                      setField(section.id, field.id, {
                        value: event.target.value,
                      })
                    }
                  />
                </label>
              </div>
            ))}
          </EditorSection>
        )
      })}

      <button
        type="button"
        className={addButtonClass}
        onClick={() =>
          onChange({
            ...data,
            sections: [...data.sections, createBiodataSection()],
          })
        }
      >
        Add section
      </button>
    </form>
  )
}
