import { useState } from 'react'
import {
  biodataCornerImages,
  clampDecorationPosition,
  createBiodataDecoration,
  decorationFlipTransform,
  DEFAULT_DECORATION_COLOR,
  DEFAULT_DECORATION_SIZE,
  hasMirroredDecoration,
  mirrorBiodataDecoration,
} from '../data/defaultBiodata'
import type { BiodataData, BiodataDecoration } from '../types'
import {
  cardClass,
  colorInputClass,
  colorPickClass,
  fieldClass,
  inputClass,
  readImageFile,
} from './editorStyles'
import { EditorSection, RemoveIconButton } from './editorUi'
import { TintedImage } from './TintedImage'

type Props = {
  data: BiodataData
  onChange: (next: BiodataData) => void
}

export function BiodataDecorationEditor({ data, onChange }: Props) {
  const [open, setOpen] = useState(true)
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

  return (
    <EditorSection
      title="Add image"
      open={open}
      onToggle={() => setOpen((current) => !current)}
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
                transform: decorationFlipTransform(decoration),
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
  )
}
