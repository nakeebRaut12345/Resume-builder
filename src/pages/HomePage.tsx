import { useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { HomeSeoContent } from '../components/HomeSeoContent'
import { BiodataSheet } from '../components/BiodataSheet'
import { MoreServicesMenu } from '../components/MoreServicesMenu'
import {
  biodataEditorPath,
  BIODATA_HOME_PATH,
  HOME_PATH,
  resumeEditorPath,
} from '../config/site'
import {
  BIODATA_SHEET_HEIGHT,
  BIODATA_SHEET_WIDTH,
  defaultBiodata,
} from '../data/defaultBiodata'
import { templates } from '../data/templates'
import type { BiodataTemplateId, TemplateId } from '../types'

type HomePageProps = {
  category: 'resume' | 'biodata'
  onCategoryChange: (category: 'resume' | 'biodata') => void
  onCreate: (template: TemplateId) => void
  onCreateBiodata: (template: BiodataTemplateId) => void
}

const biodataTemplates: Array<{
  id: BiodataTemplateId
  title: string
  description: string
  previewId: string
  data: ReturnType<typeof defaultBiodata>
}> = [
  {
    id: 'classic',
    title: 'Classic Marriage Biodata',
    description:
      'Traditional biodata with personal, family, and contact details. Add one corner design, then mirror it horizontally or vertically.',
    previewId: 'preview-biodata',
    data: defaultBiodata('classic'),
  },
  {
    id: 'floral',
    title: 'Floral Marriage Biodata',
    description:
      'White floral layout with personal details beside the photo. Add one corner design, then mirror it horizontally or vertically.',
    previewId: 'preview-biodata-floral',
    data: defaultBiodata('floral'),
  },
]

function handleInternalClick(
  event: MouseEvent<HTMLAnchorElement>,
  action: () => void,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  ) {
    return
  }
  event.preventDefault()
  action()
}

function TemplatePreview({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.36)

  useLayoutEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const updateScale = () => {
      const available = Math.max(frame.clientWidth - 16, 120)
      setScale(Math.min(0.62, available / BIODATA_SHEET_WIDTH))
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={frameRef}
      className="pointer-events-none flex justify-center overflow-hidden bg-white/35 px-3 py-3 min-[450px]:max-[1100px]:h-full min-[450px]:max-[1100px]:px-2"
      aria-hidden="true"
    >
      <div
        className="relative shrink-0"
        style={{
          width: BIODATA_SHEET_WIDTH * scale,
          height: BIODATA_SHEET_HEIGHT * scale,
        }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width: BIODATA_SHEET_WIDTH,
            height: BIODATA_SHEET_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function TemplateCard({
  title,
  description,
  href,
  onCreate,
  children,
}: {
  title: string
  description: string
  href: string
  onCreate: () => void
  children: ReactNode
}) {
  return (
    <article className="glass w-[min(360px,calc((100%-3.5rem)/3))] overflow-hidden rounded-[28px] max-[1100px]:w-full min-[450px]:max-[1100px]:flex min-[450px]:max-[1100px]:items-stretch">
      <div className="min-[450px]:max-[1100px]:order-2 min-[450px]:max-[1100px]:w-1/2">
        <TemplatePreview>{children}</TemplatePreview>
      </div>
      <div className="px-5 pt-[18px] pb-[22px] max-[450px]:text-center min-[450px]:max-[1100px]:order-1 min-[450px]:max-[1100px]:flex min-[450px]:max-[1100px]:w-1/2 min-[450px]:max-[1100px]:flex-col min-[450px]:max-[1100px]:items-center min-[450px]:max-[1100px]:justify-center min-[450px]:max-[1100px]:px-4 min-[450px]:max-[1100px]:py-6 min-[450px]:max-[1100px]:text-center">
        <h2 className="mt-0 mb-2 text-[22px] font-bold max-[640px]:text-[18px]">
          {title}
        </h2>
        <p className="mt-0 mb-4 text-sm leading-normal text-[#4b5563] max-[640px]:text-[13px]">
          {description}
        </p>
        <a
          href={href}
          className="glass-btn-primary inline-flex cursor-pointer rounded-full px-5 py-2.5 font-semibold text-white no-underline max-[1100px]:justify-center max-[450px]:min-w-[140px] min-[450px]:max-[1100px]:min-w-[120px]"
          onClick={(event) => handleInternalClick(event, onCreate)}
        >
          Create
        </a>
      </div>
    </article>
  )
}

export function HomePage({
  category,
  onCategoryChange,
  onCreate,
  onCreateBiodata,
}: HomePageProps) {
  return (
    <main className="min-h-screen px-6 pt-10 pb-14">
      <header className="glass relative z-20 mx-auto mb-8 max-w-[760px] overflow-visible rounded-[32px] px-8 py-8">
        <div className="pointer-events-none absolute inset-x-16 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#9fd0ff] via-[#c4a06a] to-[#e3b8ff]" />
        <div className="relative z-20 mb-6 flex justify-end max-sm:justify-center">
          <MoreServicesMenu />
        </div>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
          <img
            src="/ResumeBuilderLogo-sm.png"
            alt="Resume and Biodata Builder logo"
            width={291}
            height={224}
            className="h-[112px] w-auto shrink-0 object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="m-0 inline-flex items-center rounded-full bg-white/45 px-3.5 py-1 text-sm font-semibold tracking-[0.16em] text-[#6b5a3e] uppercase">
              Resume & Biodata Builder
            </p>
            <h1 className="mt-3 mb-2 font-display text-[42px] leading-none font-bold text-[#1f2430]">
              {category === 'biodata'
                ? 'Free biodata builder'
                : 'Free resume builder'}
            </h1>
            <p className="mx-auto mt-0 mb-0 max-w-[460px] text-[15px] leading-relaxed text-[#4b5563] sm:mx-0">
              {category === 'biodata'
                ? 'Create a free biodata from a classic or floral template, add your details, and download a PDF. No login required.'
                : 'Build a free resume from a template, edit your details, and download a PDF. You can also make a free biodata. No login required.'}
            </p>
            <nav
              className="glass-btn mx-auto mt-6 inline-flex rounded-full p-1 sm:mx-0"
              aria-label="Template categories"
            >
              <a
                href={HOME_PATH}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold no-underline transition-colors ${
                  category === 'resume'
                    ? 'glass-btn-primary text-white'
                    : 'bg-transparent text-[#1f2430]'
                }`}
                onClick={(event) =>
                  handleInternalClick(event, () => onCategoryChange('resume'))
                }
              >
                Resume
              </a>
              <a
                href={BIODATA_HOME_PATH}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold no-underline transition-colors ${
                  category === 'biodata'
                    ? 'glass-btn-primary text-white'
                    : 'bg-transparent text-[#1f2430]'
                }`}
                onClick={(event) =>
                  handleInternalClick(event, () => onCategoryChange('biodata'))
                }
              >
                Marriage Biodata
              </a>
            </nav>
          </div>
        </div>
      </header>

      {category === 'resume' ? (
        <div className="flex flex-wrap justify-center gap-7">
          {templates.map((template) => {
            const Preview = template.Component
            return (
              <TemplateCard
                key={template.id}
                title={template.title}
                description={template.description}
                href={resumeEditorPath(template.id)}
                onCreate={() => onCreate(template.id)}
              >
                <Preview data={template.data} sheetId={template.previewId} />
              </TemplateCard>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-7">
          {biodataTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              title={template.title}
              description={template.description}
              href={biodataEditorPath(template.id)}
              onCreate={() => onCreateBiodata(template.id)}
            >
              <BiodataSheet data={template.data} sheetId={template.previewId} />
            </TemplateCard>
          ))}
        </div>
      )}

      <HomeSeoContent
        category={category}
        onCategoryChange={onCategoryChange}
      />
    </main>
  )
}
