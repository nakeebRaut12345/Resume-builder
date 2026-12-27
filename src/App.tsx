import { useEffect, useMemo, useRef, useState } from 'react'
import { BiodataEditor } from './components/BiodataEditor'
import { BiodataSheet } from './components/BiodataSheet'
import { LiquidBackdrop } from './components/LiquidBackdrop'
import { ResumeEditor } from './components/ResumeEditor'
import { TipDownloadModal } from './components/TipDownloadModal'
import { biodataEditorPath, resumeEditorPath } from './config/site'
import {
  BIODATA_SHEET_HEIGHT,
  BIODATA_SHEET_WIDTH,
  biodataFullName,
  defaultBiodata,
} from './data/defaultBiodata'
import { resumeForTemplate } from './data/defaultResume'
import { templateById } from './data/templates'
import { HomePage } from './pages/HomePage'
import { homePathFor, parseAppPath, type AppRoute } from './seo/routes'
import { SeoHead } from './seo/SeoHead'
import type {
  BiodataData,
  BiodataTemplateId,
  ResumeData,
  TemplateId,
} from './types'
import { downloadResumePdf } from './utils/downloadPdf'

function currentRoute() {
  return parseAppPath(window.location.pathname)
}

function initialEditorState(route: AppRoute) {
  const resumeId = route.view === 'resume' ? route.template : 'classic'
  const biodataId = route.view === 'biodata' ? route.template : 'classic'
  return {
    template: resumeId,
    resume: resumeForTemplate(resumeId),
    biodata: defaultBiodata(biodataId),
  }
}

function App() {
  const startingRoute = currentRoute()
  const startingEditor = initialEditorState(startingRoute)
  const [route, setRoute] = useState<AppRoute>(startingRoute)
  const [template, setTemplate] = useState<TemplateId>(startingEditor.template)
  const [resume, setResume] = useState<ResumeData>(startingEditor.resume)
  const [biodata, setBiodata] = useState<BiodataData>(startingEditor.biodata)
  const [downloading, setDownloading] = useState(false)
  const [tipOpen, setTipOpen] = useState(false)
  const [previewScale, setPreviewScale] = useState(1)
  const previewRef = useRef<HTMLDivElement>(null)
  const activeTemplate = templateById(template)
  const PreviewTemplate = activeTemplate.Component
  const view = route.view

  const applyRoute = (next: AppRoute) => {
    setRoute(next)
    if (next.view === 'resume') {
      setTemplate(next.template)
      setResume(resumeForTemplate(next.template))
    }
    if (next.view === 'biodata') {
      setBiodata(defaultBiodata(next.template))
    }
  }

  const navigate = (path: string) => {
    const next = parseAppPath(path)
    if (window.location.pathname !== next.path) {
      window.history.pushState({}, '', next.path)
    }
    applyRoute(next)
  }

  useEffect(() => {
    const onPopState = () => applyRoute(currentRoute())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (window.location.pathname !== route.path) {
      window.history.replaceState({}, '', route.path)
    }
  }, [route.path])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, route.path])

  useEffect(() => {
    if (view === 'home') return
    const stage = previewRef.current
    if (!stage) return

    const updateScale = () => {
      const available = Math.max(stage.clientWidth - 8, 280)
      setPreviewScale(Math.min(1, available / BIODATA_SHEET_WIDTH))
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [view])

  const fileName = useMemo(() => {
    if (view === 'biodata') {
      const safeName =
        biodataFullName(biodata).replace(/\s+/g, '_') || 'Biodata'
      return `${safeName}_Biodata.pdf`
    }
    const safeName = resume.name.trim().replace(/\s+/g, '_') || 'Resume'
    return `${safeName}_Resume.pdf`
  }, [biodata, resume.name, view])

  const createFromTemplate = (next: TemplateId) => {
    navigate(resumeEditorPath(next))
  }

  const createBiodata = (next: BiodataTemplateId) => {
    navigate(biodataEditorPath(next))
  }

  const handleDownload = async () => {
    const stage = previewRef.current
    const sheet = stage?.querySelector('#resume-sheet')
    const inner = stage?.querySelector('.resume-scale-inner')
    const wrapper = stage?.querySelector('.resume-scale')
    if (
      !(sheet instanceof HTMLElement) ||
      !(inner instanceof HTMLElement) ||
      !(wrapper instanceof HTMLElement) ||
      downloading
    ) {
      return
    }

    setDownloading(true)
    const previousTransform = inner.style.transform
    const previousWidth = wrapper.style.width
    const previousHeight = wrapper.style.height
    inner.style.transform = 'scale(1)'
    wrapper.style.width = `${BIODATA_SHEET_WIDTH}px`
    wrapper.style.height = `${BIODATA_SHEET_HEIGHT}px`

    try {
      await downloadResumePdf(sheet, fileName)
      setTipOpen(false)
    } catch (error) {
      console.error(error)
    } finally {
      inner.style.transform = previousTransform
      wrapper.style.width = previousWidth
      wrapper.style.height = previousHeight
      setDownloading(false)
    }
  }

  if (view === 'home') {
    return (
      <>
        <SeoHead route={route} />
        <LiquidBackdrop />
        <HomePage
          category={route.category}
          onCategoryChange={(category) => navigate(homePathFor(category))}
          onCreate={createFromTemplate}
          onCreateBiodata={createBiodata}
        />
      </>
    )
  }

  const isBiodata = view === 'biodata'

  return (
    <div className="flex min-h-screen flex-col">
      <SeoHead route={route} />
      <LiquidBackdrop />
      <header className="glass mx-4 mt-4 flex items-center justify-between gap-4 rounded-[24px] px-6 py-[18px] text-[#1f2430] max-[800px]:flex-col max-[800px]:items-start">
        <div>
          <p className="m-0 text-xs tracking-[0.16em] text-[#6b5a3e] uppercase">
            Resume & Biodata Builder
          </p>
          <h1 className="mt-0.5 mb-0 text-2xl font-semibold">
            {isBiodata
              ? route.template === 'floral'
                ? 'Create your floral marriage biodata'
                : 'Create your marriage biodata'
              : `Create your ${activeTemplate.title}`}
          </h1>
          <p className="mt-1 mb-0 max-w-[520px] text-sm leading-relaxed text-[#4b5563]">
            {isBiodata
              ? 'Edit personal and family details, preview the biodata, and download a free PDF. No login required.'
              : `${activeTemplate.description} Edit the template and download a free PDF. No login required.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={homePathFor(isBiodata ? 'biodata' : 'resume')}
            className="glass-btn inline-flex cursor-pointer rounded-full px-3.5 py-2.5 text-[#1f2430] no-underline"
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.altKey ||
                event.ctrlKey ||
                event.shiftKey
              ) {
                return
              }
              event.preventDefault()
              navigate(homePathFor(isBiodata ? 'biodata' : 'resume'))
            }}
          >
            Templates
          </a>
          <button
            type="button"
            className="glass-btn cursor-pointer rounded-full px-3.5 py-2.5 text-[#1f2430]"
            onClick={() =>
              isBiodata
                ? setBiodata(defaultBiodata(biodata.template))
                : setResume(resumeForTemplate(template))
            }
          >
            {isBiodata ? 'Reset biodata' : 'Reset template'}
          </button>
          <button
            type="button"
            className="glass-btn-primary cursor-pointer rounded-full px-3.5 py-2.5 font-semibold text-white disabled:cursor-wait disabled:opacity-70"
            onClick={() => setTipOpen(true)}
            disabled={downloading}
          >
            {downloading ? 'Preparing PDF...' : 'Download PDF'}
          </button>
        </div>
      </header>

      <main className="grid min-h-0 flex-1 grid-cols-[360px_1fr] gap-4 p-4 max-[1100px]:grid-cols-1">
        <aside className="glass max-h-[calc(100vh-118px)] overflow-auto rounded-[24px] max-[1100px]:max-h-none">
          {isBiodata ? (
            <BiodataEditor data={biodata} onChange={setBiodata} />
          ) : (
            <ResumeEditor data={resume} onChange={setResume} />
          )}
        </aside>

        <section className="glass overflow-auto rounded-[24px] px-6 pt-5 pb-8">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#4b5563]">
            <p className="m-0">
              {isBiodata ? 'Live biodata preview' : 'Live template preview'}
            </p>
            <span>A4</span>
          </div>
          <div
            className="flex justify-center max-[1100px]:overflow-auto"
            ref={previewRef}
          >
            <div
              className="resume-scale relative"
              style={{
                width: BIODATA_SHEET_WIDTH * previewScale,
                height: BIODATA_SHEET_HEIGHT * previewScale,
              }}
            >
              <div
                className="resume-scale-inner origin-top-left"
                style={{ transform: `scale(${previewScale})` }}
              >
                {isBiodata ? (
                  <BiodataSheet
                    data={biodata}
                    interactive
                    onDecorationsChange={(decorations) =>
                      setBiodata((current) => ({ ...current, decorations }))
                    }
                  />
                ) : (
                  <PreviewTemplate data={resume} />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {tipOpen ? (
        <TipDownloadModal
          downloading={downloading}
          onClose={() => {
            if (!downloading) setTipOpen(false)
          }}
          onDownload={() => {
            void handleDownload()
          }}
        />
      ) : null}
    </div>
  )
}

export default App
