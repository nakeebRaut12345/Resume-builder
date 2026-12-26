import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

const A4_WIDTH_MM = 210
const A4_HEIGHT_MM = 297

async function waitForImages(root: HTMLElement) {
  const started = Date.now()
  while (
    root.querySelector('img[data-tinting="true"]') &&
    Date.now() - started < 4000
  ) {
    await new Promise((resolve) => window.setTimeout(resolve, 40))
  }

  const images = [...root.querySelectorAll('img')]
  await Promise.all(
    images.map(async (img) => {
      if (img.complete && img.naturalWidth > 0) return
      try {
        await img.decode()
      } catch {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true })
          img.addEventListener('error', () => resolve(), { once: true })
        })
      }
    }),
  )
}

const IMAGE_RASTER_SCALE = 2

function isSvgImage(img: HTMLImageElement) {
  const src = img.currentSrc || img.src || ''
  return src.startsWith('data:image/svg+xml') || /\.svg(?:$|[?#])/i.test(src)
}

function parseSvgAspect(svgText: string) {
  const viewBox = svgText.match(
    /viewBox\s*=\s*["']\s*([-\d.]+)[,\s]+([-\d.]+)[,\s]+([-\d.]+)[,\s]+([-\d.]+)\s*["']/i,
  )
  if (viewBox) {
    const width = Number(viewBox[3])
    const height = Number(viewBox[4])
    if (width > 0 && height > 0) return width / height
  }

  const width = svgText.match(/\bwidth\s*=\s*["']\s*([\d.]+)/i)
  const height = svgText.match(/\bheight\s*=\s*["']\s*([\d.]+)/i)
  if (width && height) {
    const parsedWidth = Number(width[1])
    const parsedHeight = Number(height[1])
    if (parsedWidth > 0 && parsedHeight > 0) return parsedWidth / parsedHeight
  }

  return null
}

async function svgAspectRatio(img: HTMLImageElement) {
  const src = img.currentSrc || img.src
  try {
    if (src.startsWith('data:image/svg+xml')) {
      const comma = src.indexOf(',')
      if (comma < 0) return null
      const payload = src.slice(comma + 1)
      const text = src.slice(0, comma).includes('base64')
        ? atob(payload)
        : decodeURIComponent(payload)
      return parseSvgAspect(text)
    }

    const response = await fetch(src)
    if (!response.ok) return null
    return parseSvgAspect(await response.text())
  } catch {
    return null
  }
}

function fitRect(
  imageRatio: number,
  boxWidth: number,
  boxHeight: number,
  fit: string,
) {
  const boxRatio = boxWidth / boxHeight
  let dx = 0
  let dy = 0
  let dw = boxWidth
  let dh = boxHeight

  if (fit === 'contain') {
    if (imageRatio > boxRatio) {
      dh = boxWidth / imageRatio
      dy = (boxHeight - dh) / 2
    } else {
      dw = boxHeight * imageRatio
      dx = (boxWidth - dw) / 2
    }
  } else if (fit === 'cover') {
    if (imageRatio > boxRatio) {
      dw = boxHeight * imageRatio
      dx = (boxWidth - dw) / 2
    } else {
      dh = boxWidth / imageRatio
      dy = (boxHeight - dh) / 2
    }
  }

  return { dx, dy, dw, dh }
}

async function drawFittedImage(
  img: HTMLImageElement,
  width: number,
  height: number,
  fit: string,
) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width * IMAGE_RASTER_SCALE))
  canvas.height = Math.max(1, Math.round(height * IMAGE_RASTER_SCALE))
  const ctx = canvas.getContext('2d')
  if (!ctx || !img.naturalWidth || !img.naturalHeight) return null

  if (isSvgImage(img)) {
    const imageRatio =
      (await svgAspectRatio(img)) ?? img.naturalWidth / img.naturalHeight
    const fitted = fitRect(imageRatio, canvas.width, canvas.height, fit)
    ctx.drawImage(img, fitted.dx, fitted.dy, fitted.dw, fitted.dh)
    return canvas
  }

  const imageRatio = img.naturalWidth / img.naturalHeight
  const boxRatio = width / height
  let dx = 0
  let dy = 0
  let dw = canvas.width
  let dh = canvas.height
  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight

  if (fit === 'cover') {
    if (imageRatio > boxRatio) {
      sw = img.naturalHeight * boxRatio
      sx = (img.naturalWidth - sw) / 2
    } else {
      sh = img.naturalWidth / boxRatio
      sy = (img.naturalHeight - sh) / 2
    }
  } else if (fit === 'contain') {
    if (imageRatio > boxRatio) {
      dh = canvas.width / imageRatio
      dy = (canvas.height - dh) / 2
    } else {
      dw = canvas.height * imageRatio
      dx = (canvas.width - dw) / 2
    }
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)
  return canvas
}

function bakeImageTransform(source: HTMLCanvasElement, transform: string) {
  if (!transform || transform === 'none') return source

  const canvas = document.createElement('canvas')
  canvas.width = source.width
  canvas.height = source.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return source

  const matrix = new DOMMatrix(transform)
  const originX = canvas.width / 2
  const originY = canvas.height / 2
  ctx.translate(originX, originY)
  ctx.transform(
    matrix.a,
    matrix.b,
    matrix.c,
    matrix.d,
    matrix.e * IMAGE_RASTER_SCALE,
    matrix.f * IMAGE_RASTER_SCALE,
  )
  ctx.translate(-originX, -originY)
  ctx.drawImage(source, 0, 0)
  return canvas
}

const COLOR_PROPS = [
  'color',
  'backgroundColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'outlineColor',
  'textDecorationColor',
  'columnRuleColor',
  'webkitTextStrokeColor',
  'caretColor',
] as const

const COLOR_VALUE_PROPS = ['boxShadow', 'textShadow', 'backgroundImage'] as const

function usesModernColor(value: string) {
  return /oklab|oklch|\blab\(|\blch\(|color-mix|\bcolor\(/i.test(value)
}

function cssColorToRgba(color: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return color

  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = '#000000'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`
}

function flattenModernColors(root: HTMLElement) {
  const restores: Array<() => void> = []
  const elements = [root, ...root.querySelectorAll<HTMLElement>('*')]

  for (const el of elements) {
    const computed = getComputedStyle(el)
    const previous: Partial<
      Record<(typeof COLOR_PROPS)[number] | (typeof COLOR_VALUE_PROPS)[number], string>
    > = {}
    let changed = false

    for (const prop of COLOR_PROPS) {
      const value = computed[prop]
      if (!value || !usesModernColor(value)) continue
      previous[prop] = el.style[prop]
      el.style[prop] = cssColorToRgba(value)
      changed = true
    }

    for (const prop of COLOR_VALUE_PROPS) {
      const value = computed[prop]
      if (!value || !usesModernColor(value)) continue
      previous[prop] = el.style[prop]
      el.style[prop] = value.replace(
        /(?:oklab|oklch|lab|lch|color-mix|color)\([^)]*\)/gi,
        (match) => cssColorToRgba(match),
      )
      changed = true
    }

    if (!changed) continue

    restores.push(() => {
      for (const prop of COLOR_PROPS) {
        if (previous[prop] == null) continue
        el.style[prop] = previous[prop] ?? ''
      }
      for (const prop of COLOR_VALUE_PROPS) {
        if (previous[prop] == null) continue
        el.style[prop] = previous[prop] ?? ''
      }
    })
  }

  return () => {
    restores.forEach((restore) => restore())
  }
}

function preserveHtml2CanvasFontMetrics() {
  const style = document.createElement('style')
  style.setAttribute('data-html2canvas-metrics', 'true')
  // Tailwind sets img { display: block }, which breaks html2canvas baseline
  // measurement and drops pill labels to the bottom of the chip.
  style.textContent = `
    body > div[style*="visibility: hidden"] > span + img {
      display: inline-block !important;
      width: 1px !important;
      height: 1px !important;
      max-width: none !important;
      vertical-align: 2px !important;
    }
  `
  document.head.appendChild(style)
  return () => {
    style.remove()
  }
}

async function flattenObjectFitImages(root: HTMLElement) {
  const restores: Array<() => void> = []

  for (const img of root.querySelectorAll('img')) {
    const computed = getComputedStyle(img)
    const fit = computed.objectFit
    const transform = computed.transform
    const needsFit = fit === 'cover' || fit === 'contain'
    const needsTransform = Boolean(transform && transform !== 'none')
    if (!needsFit && !needsTransform) continue
    if (!img.naturalWidth || !img.naturalHeight) continue

    const width = img.clientWidth
    const height = img.clientHeight
    if (!width || !height) continue

    const fitted = await drawFittedImage(
      img,
      width,
      height,
      needsFit ? fit : 'fill',
    )
    if (!fitted) continue
    const baked = bakeImageTransform(fitted, transform)

    const previousSrc = img.getAttribute('src')
    const previousFit = img.style.objectFit
    const previousTransform = img.style.transform
    restores.push(() => {
      if (previousSrc == null) img.removeAttribute('src')
      else img.setAttribute('src', previousSrc)
      img.style.objectFit = previousFit
      img.style.transform = previousTransform
    })

    img.style.objectFit = 'fill'
    img.style.transform = 'none'
    img.src = baked.toDataURL('image/png')
  }

  await waitForImages(root)
  return () => {
    restores.forEach((restore) => restore())
  }
}

export async function downloadResumePdf(element: HTMLElement, filename: string) {
  await document.fonts.ready
  await waitForImages(element)

  const restoreImages = await flattenObjectFitImages(element)
  const restoreColors = flattenModernColors(element)
  const restoreMetrics = preserveHtml2CanvasFontMetrics()

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: element.offsetWidth,
      height: element.offsetHeight,
      windowWidth: element.offsetWidth,
      windowHeight: element.offsetHeight,
      onclone: (_clonedDoc, clonedElement) => {
        flattenModernColors(clonedElement)
      },
    })

    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    })

    const imageRatio = canvas.width / canvas.height
    const pageRatio = A4_WIDTH_MM / A4_HEIGHT_MM
    let drawWidth = A4_WIDTH_MM
    let drawHeight = A4_HEIGHT_MM
    let offsetX = 0
    let offsetY = 0

    if (imageRatio > pageRatio) {
      drawHeight = A4_WIDTH_MM / imageRatio
      offsetY = (A4_HEIGHT_MM - drawHeight) / 2
    } else if (imageRatio < pageRatio) {
      drawWidth = A4_HEIGHT_MM * imageRatio
      offsetX = (A4_WIDTH_MM - drawWidth) / 2
    }

    pdf.addImage(
      canvas.toDataURL('image/jpeg', 0.98),
      'JPEG',
      offsetX,
      offsetY,
      drawWidth,
      drawHeight,
    )
    pdf.save(filename)
  } finally {
    restoreMetrics()
    restoreColors()
    restoreImages()
  }
}
