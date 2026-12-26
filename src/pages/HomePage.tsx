import { useState } from 'react'
import { BiodataSheet } from '../components/BiodataSheet'
import { defaultBiodata } from '../data/defaultBiodata'
import { templates } from '../data/templates'
import type { BiodataTemplateId, TemplateId } from '../types'

type HomePageProps = {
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
    title: 'Marriage Biodata',
    description:
      'Traditional biodata with personal, family, and contact details. Add or remove keys, and include a header image or photo if needed.',
    previewId: 'preview-biodata',
    data: defaultBiodata('classic'),
  },
  {
    id: 'floral',
    title: 'Floral Biodata',
    description:
      'White floral layout with personal details beside the photo. Add one corner design, then mirror it horizontally or vertically.',
    previewId: 'preview-biodata-floral',
    data: defaultBiodata('floral'),
  },
]

export function HomePage({ onCreate, onCreateBiodata }: HomePageProps) {
  const [category, setCategory] = useState<'resume' | 'biodata'>('resume')

  return (
    <div className="min-h-screen px-6 pt-10 pb-14">
      <header className="glass relative mx-auto mb-8 max-w-[760px] overflow-hidden rounded-[32px] px-8 py-8">
        <div className="pointer-events-none absolute inset-x-16 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#9fd0ff] via-[#c4a06a] to-[#e3b8ff]" />
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
          <img
            src="/ResumeBuilderLogo.png"
            alt="Resume and Biodata Builder"
            className="h-[112px] w-auto shrink-0 object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="m-0 inline-flex items-center rounded-full bg-white/45 px-3.5 py-1 text-sm font-semibold tracking-[0.16em] text-[#6b5a3e] uppercase">
              Resume & Biodata Builder
            </p>
            <h1 className="mt-3 mb-2 font-display text-[42px] leading-none font-bold text-[#1f2430]">
              Choose a template
            </h1>
            <p className="mx-auto mt-0 mb-0 max-w-[460px] text-[15px] leading-relaxed text-[#4b5563] sm:mx-0">
              Preview a design, then create your resume or marriage biodata.
            </p>
            <div className="glass-btn mx-auto mt-6 inline-flex rounded-full p-1 sm:mx-0">
              <button
                type="button"
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  category === 'resume'
                    ? 'glass-btn-primary text-white'
                    : 'bg-transparent text-[#1f2430]'
                }`}
                onClick={() => setCategory('resume')}
              >
                Resume
              </button>
              <button
                type="button"
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  category === 'biodata'
                    ? 'glass-btn-primary text-white'
                    : 'bg-transparent text-[#1f2430]'
                }`}
                onClick={() => setCategory('biodata')}
              >
                Marriage Biodata
              </button>
            </div>
          </div>
        </div>
      </header>

      {category === 'resume' ? (
        <div className="flex flex-wrap justify-center gap-7">
          {templates.map((template) => {
            const Preview = template.Component
            return (
              <article
                key={template.id}
                className="glass w-[min(360px,calc((100%-3.5rem)/3))] overflow-hidden rounded-[28px] max-[1100px]:w-full"
              >
                <div
                  className="pointer-events-none flex h-[430px] justify-center overflow-hidden bg-white/35"
                  aria-hidden="true"
                >
                  <div className="origin-top scale-[0.36]">
                    <Preview data={template.data} sheetId={template.previewId} />
                  </div>
                </div>
                <div className="px-5 pt-[18px] pb-[22px]">
                  <h2 className="mt-0 mb-2 text-[22px] font-bold">
                    {template.title}
                  </h2>
                  <p className="mt-0 mb-4 text-sm leading-normal text-[#4b5563]">
                    {template.description}
                  </p>
                  <button
                    type="button"
                    className="glass-btn-primary cursor-pointer rounded-full px-5 py-2.5 font-semibold text-white"
                    onClick={() => onCreate(template.id)}
                  >
                    Create
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-7">
          {biodataTemplates.map((template) => (
            <article
              key={template.id}
              className="glass w-[min(360px,calc((100%-3.5rem)/3))] overflow-hidden rounded-[28px] max-[1100px]:w-full"
            >
              <div
                className="pointer-events-none flex h-[430px] justify-center overflow-hidden bg-white/35"
                aria-hidden="true"
              >
                <div className="origin-top scale-[0.36]">
                  <BiodataSheet data={template.data} sheetId={template.previewId} />
                </div>
              </div>
              <div className="px-5 pt-[18px] pb-[22px]">
                <h2 className="mt-0 mb-2 text-[22px] font-bold">
                  {template.title}
                </h2>
                <p className="mt-0 mb-4 text-sm leading-normal text-[#4b5563]">
                  {template.description}
                </p>
                <button
                  type="button"
                  className="glass-btn-primary cursor-pointer rounded-full px-5 py-2.5 font-semibold text-white"
                  onClick={() => onCreateBiodata(template.id)}
                >
                  Create
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
