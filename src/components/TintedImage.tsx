import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { getTintedImage, needsImagePrep, tintImage } from '../utils/tintImage'

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  color?: string
}

export function TintedImage({ src, color = '', alt = '', ...props }: Props) {
  const prepared = needsImagePrep(src, color)
  const cached = getTintedImage(src, color) ?? src
  const [tintedSrc, setTintedSrc] = useState(cached)
  const [pending, setPending] = useState(prepared && !getTintedImage(src, color))

  useEffect(() => {
    let cancelled = false
    const ready = getTintedImage(src, color)
    if (!prepared || ready) {
      setTintedSrc(ready ?? src)
      setPending(false)
      return
    }

    setPending(true)
    setTintedSrc(src)
    void tintImage(src, color)
      .then((next) => {
        if (!cancelled) {
          setTintedSrc(next)
          setPending(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTintedSrc(src)
          setPending(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [src, color, prepared])

  return (
    <img
      {...props}
      alt={alt}
      data-tinting={pending ? 'true' : undefined}
      src={prepared ? tintedSrc : src}
    />
  )
}
