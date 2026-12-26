import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import {
  BIODATA_SHEET_HEIGHT,
  BIODATA_SHEET_WIDTH,
  clampDecorationPosition,
  decorationFlipTransform,
} from '../data/defaultBiodata'
import type { BiodataData, BiodataDecoration } from '../types'
import { TintedImage } from './TintedImage'

type Props = {
  data: BiodataData
  interactive?: boolean
  onDecorationsChange?: (decorations: BiodataDecoration[]) => void
}

export function BiodataDecorations({
  data,
  interactive = false,
  onDecorationsChange,
}: Props) {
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
      const scaleX = rect.width / BIODATA_SHEET_WIDTH
      const scaleY = rect.height / BIODATA_SHEET_HEIGHT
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

  return data.decorations.map((decoration) => (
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
        transform: decorationFlipTransform(decoration),
      }}
      onPointerDown={
        interactive
          ? (event) => moveDecoration(event, decoration)
          : undefined
      }
    />
  ))
}
