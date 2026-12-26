const tintCache = new Map<string, string>()

function hexToRgb(hex: string) {
  const value = hex.replace('#', '')
  const normalized =
    value.length === 3
      ? value
          .split('')
          .map((part) => part + part)
          .join('')
      : value
  const parsed = Number.parseInt(normalized, 16)
  if (!Number.isFinite(parsed)) return { r: 180, g: 161, b: 114 }
  return {
    r: (parsed >> 16) & 255,
    g: (parsed >> 8) & 255,
    b: parsed & 255,
  }
}

function rgbToHsl(r: number, g: number, b: number) {
  const red = r / 255
  const green = g / 255
  const blue = b / 255
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const lightness = (max + min) / 2
  const delta = max - min

  if (delta === 0) return { h: 0, s: 0, l: lightness }

  const saturation =
    lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min)
  let hue = 0
  if (max === red) hue = (green - blue) / delta + (green < blue ? 6 : 0)
  else if (max === green) hue = (blue - red) / delta + 2
  else hue = (red - green) / delta + 4

  return { h: hue * 60, s: saturation, l: lightness }
}

function hueToRgb(p: number, q: number, t: number) {
  let tone = t
  if (tone < 0) tone += 1
  if (tone > 1) tone -= 1
  if (tone < 1 / 6) return p + (q - p) * 6 * tone
  if (tone < 1 / 2) return q
  if (tone < 2 / 3) return p + (q - p) * (2 / 3 - tone) * 6
  return p
}

function hslToRgb(h: number, s: number, l: number) {
  if (s === 0) {
    const value = Math.round(l * 255)
    return { r: value, g: value, b: value }
  }

  const hue = ((h % 360) + 360) % 360 / 360
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return {
    r: Math.round(hueToRgb(p, q, hue + 1 / 3) * 255),
    g: Math.round(hueToRgb(p, q, hue) * 255),
    b: Math.round(hueToRgb(p, q, hue - 1 / 3) * 255),
  }
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not load image'))
    image.src = src
  })
}

export function isCornerAsset(src: string) {
  return /biodata-corner-/i.test(src)
}

export function needsImagePrep(src: string, color: string) {
  return Boolean(color) || isCornerAsset(src)
}

function pixelSatLum(red: number, green: number, blue: number) {
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  return {
    sat: max === 0 ? 0 : (max - min) / max,
    lum: 0.299 * red + 0.587 * green + 0.114 * blue,
  }
}

function clearCornerFringe(pixels: ImageData) {
  const { data, width, height } = pixels
  const core = new Uint8Array(width * height)

  for (let pixel = 0, index = 0; pixel < core.length; pixel += 1, index += 4) {
    if (!data[index + 3]) continue
    const { sat } = pixelSatLum(data[index], data[index + 1], data[index + 2])
    if (sat >= 0.42) core[pixel] = 1
  }

  const next = new Uint8ClampedArray(data)
  const radius = 5

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const pixel = y * width + x
      const index = pixel * 4
      if (!data[index + 3]) {
        next[index] = 0
        next[index + 1] = 0
        next[index + 2] = 0
        continue
      }

      const { sat, lum } = pixelSatLum(
        data[index],
        data[index + 1],
        data[index + 2],
      )
      if (core[pixel]) continue

      let nearby = 0
      let red = 0
      let green = 0
      let blue = 0
      for (let dy = -radius; dy <= radius; dy += 1) {
        for (let dx = -radius; dx <= radius; dx += 1) {
          const nx = x + dx
          const ny = y + dy
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue
          const neighbor = ny * width + nx
          if (!core[neighbor]) continue
          const neighborIndex = neighbor * 4
          nearby += 1
          red += data[neighborIndex]
          green += data[neighborIndex + 1]
          blue += data[neighborIndex + 2]
        }
      }

      if (!nearby) {
        if (sat < 0.28 && lum > 150) {
          next[index] = 0
          next[index + 1] = 0
          next[index + 2] = 0
          next[index + 3] = 0
        }
        continue
      }

      const mix = Math.min(1, Math.max(0, (0.42 - sat) / 0.42))
      next[index] = Math.round(data[index] * (1 - mix) + (red / nearby) * mix)
      next[index + 1] = Math.round(
        data[index + 1] * (1 - mix) + (green / nearby) * mix,
      )
      next[index + 2] = Math.round(
        data[index + 2] * (1 - mix) + (blue / nearby) * mix,
      )
      if (sat < 0.18 && lum > 170) {
        next[index + 3] = Math.round(255 * (sat / 0.18))
      }
    }
  }

  data.set(next)
}

function cacheKey(src: string, color: string) {
  return `${color}|${src}`
}

export function getTintedImage(src: string, color: string) {
  if (!needsImagePrep(src, color)) return src
  return tintCache.get(cacheKey(src, color))
}

export async function tintImage(src: string, color: string) {
  if (!needsImagePrep(src, color)) return src

  const cached = getTintedImage(src, color)
  if (cached) return cached

  const image = await loadImage(src)
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth || image.width
  canvas.height = image.naturalHeight || image.height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx || !canvas.width || !canvas.height) return src

  ctx.drawImage(image, 0, 0)
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height)
  if (isCornerAsset(src)) clearCornerFringe(pixels)

  if (color) {
    const targetRgb = hexToRgb(color)
    const target = rgbToHsl(targetRgb.r, targetRgb.g, targetRgb.b)

    for (let index = 0; index < pixels.data.length; index += 4) {
      const alpha = pixels.data[index + 3]
      if (alpha === 0) continue

      const source = rgbToHsl(
        pixels.data[index],
        pixels.data[index + 1],
        pixels.data[index + 2],
      )
      const tinted = hslToRgb(
        target.h,
        Math.min(1, target.s * (0.28 + 0.72 * source.s)),
        source.l,
      )
      pixels.data[index] = tinted.r
      pixels.data[index + 1] = tinted.g
      pixels.data[index + 2] = tinted.b
    }
  }

  ctx.putImageData(pixels, 0, 0)
  const preparedSrc = canvas.toDataURL('image/png')
  tintCache.set(cacheKey(src, color), preparedSrc)
  return preparedSrc
}
