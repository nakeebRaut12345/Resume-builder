import { useState, type ReactNode } from 'react'
import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeData,
  SectionId,
} from '../types'
import { createId } from '../data/defaultResume'

type ResumeEditorProps = {
  data: ResumeData
  onChange: (next: ResumeData) => void
}

type EditorPanelId =
  | 'colors'
  | 'personal'
  | 'contact'
  | 'summary'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'languages'
  | 'experience'
  | 'projects'

const fieldClass = 'mb-2.5 flex flex-col gap-1.5 text-[13px] text-[#4b5563]'
const inputClass =
  'glass-input w-full rounded-2xl px-2.5 py-[9px] text-[#1f2430] outline-none'
const colorPickClass =
  'mb-0 flex flex-row items-center justify-between gap-2 text-[13px] text-[#4b5563]'
const colorInputClass =
  'glass-input h-8 w-[42px] cursor-pointer rounded-xl p-0.5'
const addButtonClass =
  'glass-btn-primary cursor-pointer rounded-full px-3.5 py-2 text-white'
const cardClass = 'glass mb-3 rounded-[18px] p-3'
const ghostButtonClass = 'cursor-pointer bg-transparent p-0 text-[#9b3d3d]'

const defaultOpenPanels: Record<EditorPanelId, boolean> = {
  colors: true,
  personal: true,
  contact: true,
  summary: false,
  education: false,
  skills: false,
  certifications: false,
  languages: false,
  experience: false,
  projects: false,
}

function updateListItem<T extends { id: string }>(
  items: T[],
  id: string,
  patch: Partial<T>,
) {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item))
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
      <div className="flex flex-wrap items-center justify-between gap-2">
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
          <h2 className="m-0 text-sm font-bold tracking-[0.08em] text-[#3b4252] uppercase">
            {title}
          </h2>
        </button>
        {actions ? (
          <div className="flex flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>
      {open ? <div className="mt-3">{children}</div> : null}
    </section>
  )
}

export function ResumeEditor({ data, onChange }: ResumeEditorProps) {
  const [openPanels, setOpenPanels] = useState(defaultOpenPanels)

  const togglePanel = (id: EditorPanelId) => {
    setOpenPanels((current) => ({ ...current, [id]: !current[id] }))
  }

  const openPanel = (id: EditorPanelId) => {
    setOpenPanels((current) => ({ ...current, [id]: true }))
  }

  const setField = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    onChange({ ...data, [key]: value })
  }

  const setEducation = (id: string, patch: Partial<EducationItem>) => {
    setField('education', updateListItem(data.education, id, patch))
  }

  const setExperience = (id: string, patch: Partial<ExperienceItem>) => {
    setField('experience', updateListItem(data.experience, id, patch))
  }

  const setProject = (id: string, patch: Partial<ProjectItem>) => {
    setField('projects', updateListItem(data.projects, id, patch))
  }

  const setThemeColor = (
    key: 'name' | 'text' | 'accent' | 'sidebar',
    value: string,
  ) => {
    setField('colors', { ...data.colors, [key]: value })
  }

  const setSectionColor = (section: SectionId, value: string) => {
    setField('colors', {
      ...data.colors,
      sections: { ...data.colors.sections, [section]: value },
    })
  }

  const sectionColorAction = (section: SectionId) => (
    <label className={colorPickClass}>
      Color
      <input
        className={colorInputClass}
        type="color"
        value={data.colors.sections[section]}
        onChange={(event) => setSectionColor(section, event.target.value)}
      />
    </label>
  )

  return (
    <form
      className="flex flex-col gap-3 p-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <EditorSection
        title="Colors"
        open={openPanels.colors}
        onToggle={() => togglePanel('colors')}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <label className={colorPickClass}>
            Name
            <input
              className={colorInputClass}
              type="color"
              value={data.colors.name}
              onChange={(event) => setThemeColor('name', event.target.value)}
            />
          </label>
          <label className={colorPickClass}>
            Text
            <input
              className={colorInputClass}
              type="color"
              value={data.colors.text}
              onChange={(event) => setThemeColor('text', event.target.value)}
            />
          </label>
          <label className={colorPickClass}>
            Accent
            <input
              className={colorInputClass}
              type="color"
              value={data.colors.accent}
              onChange={(event) => setThemeColor('accent', event.target.value)}
            />
          </label>
          <label className={colorPickClass}>
            Sidebar
            <input
              className={colorInputClass}
              type="color"
              value={data.colors.sidebar}
              onChange={(event) => setThemeColor('sidebar', event.target.value)}
            />
          </label>
        </div>
      </EditorSection>

      <EditorSection
        title="Personal"
        open={openPanels.personal}
        onToggle={() => togglePanel('personal')}
      >
        <label className={fieldClass}>
          Full name
          <input
            className={inputClass}
            value={data.name}
            onChange={(event) => setField('name', event.target.value)}
          />
        </label>
        <label className={fieldClass}>
          Job title
          <input
            className={inputClass}
            value={data.title}
            onChange={(event) => setField('title', event.target.value)}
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
              const reader = new FileReader()
              reader.onload = () => {
                if (typeof reader.result === 'string') {
                  setField('photo', reader.result)
                }
              }
              reader.readAsDataURL(file)
            }}
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Contact"
        open={openPanels.contact}
        onToggle={() => togglePanel('contact')}
        actions={sectionColorAction('contact')}
      >
        <label className={fieldClass}>
          Phone
          <input
            className={inputClass}
            value={data.phone}
            onChange={(event) => setField('phone', event.target.value)}
          />
        </label>
        <label className={fieldClass}>
          Email
          <input
            className={inputClass}
            value={data.email}
            onChange={(event) => setField('email', event.target.value)}
          />
        </label>
        <label className={fieldClass}>
          Location
          <input
            className={inputClass}
            value={data.location}
            onChange={(event) => setField('location', event.target.value)}
          />
        </label>
        <label className={fieldClass}>
          Website
          <input
            className={inputClass}
            value={data.website}
            onChange={(event) => setField('website', event.target.value)}
          />
        </label>
        <label className={fieldClass}>
          Social
          <input
            className={inputClass}
            value={data.social}
            onChange={(event) => setField('social', event.target.value)}
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Profile summary"
        open={openPanels.summary}
        onToggle={() => togglePanel('summary')}
        actions={sectionColorAction('summary')}
      >
        <label className={fieldClass}>
          Summary
          <textarea
            className={`${inputClass} resize-y`}
            rows={5}
            value={data.summary}
            onChange={(event) => setField('summary', event.target.value)}
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Education"
        open={openPanels.education}
        onToggle={() => togglePanel('education')}
        actions={
          <>
            {sectionColorAction('education')}
            <button
              type="button"
              className={addButtonClass}
              onClick={() => {
                openPanel('education')
                setField('education', [
                  ...data.education,
                  {
                    id: createId('edu'),
                    years: '',
                    school: '',
                    location: '',
                    details: [''],
                  },
                ])
              }}
            >
              Add
            </button>
          </>
        }
      >
        {data.education.map((item) => (
          <div className={cardClass} key={item.id}>
            <label className={fieldClass}>
              Years
              <input
                className={inputClass}
                value={item.years}
                onChange={(event) =>
                  setEducation(item.id, { years: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              School
              <input
                className={inputClass}
                value={item.school}
                onChange={(event) =>
                  setEducation(item.id, { school: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Location
              <input
                className={inputClass}
                value={item.location}
                onChange={(event) =>
                  setEducation(item.id, { location: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Details (one per line)
              <textarea
                className={`${inputClass} resize-y`}
                rows={3}
                value={item.details.join('\n')}
                onChange={(event) =>
                  setEducation(item.id, {
                    details: event.target.value.split('\n'),
                  })
                }
              />
            </label>
            <button
              type="button"
              className={ghostButtonClass}
              onClick={() =>
                setField(
                  'education',
                  data.education.filter((entry) => entry.id !== item.id),
                )
              }
            >
              Remove
            </button>
          </div>
        ))}
      </EditorSection>

      <EditorSection
        title="Skills"
        open={openPanels.skills}
        onToggle={() => togglePanel('skills')}
        actions={sectionColorAction('skills')}
      >
        <label className={fieldClass}>
          One skill per line
          <textarea
            className={`${inputClass} resize-y`}
            rows={6}
            value={data.skills.join('\n')}
            onChange={(event) => setField('skills', event.target.value.split('\n'))}
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Certifications"
        open={openPanels.certifications}
        onToggle={() => togglePanel('certifications')}
        actions={sectionColorAction('certifications')}
      >
        <label className={fieldClass}>
          One certification per line
          <textarea
            className={`${inputClass} resize-y`}
            rows={3}
            value={data.certifications.join('\n')}
            onChange={(event) =>
              setField('certifications', event.target.value.split('\n'))
            }
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Languages"
        open={openPanels.languages}
        onToggle={() => togglePanel('languages')}
        actions={sectionColorAction('languages')}
      >
        <label className={fieldClass}>
          One language per line
          <textarea
            className={`${inputClass} resize-y`}
            rows={4}
            value={data.languages.join('\n')}
            onChange={(event) =>
              setField('languages', event.target.value.split('\n'))
            }
          />
        </label>
      </EditorSection>

      <EditorSection
        title="Work experience"
        open={openPanels.experience}
        onToggle={() => togglePanel('experience')}
        actions={
          <>
            {sectionColorAction('experience')}
            <button
              type="button"
              className={addButtonClass}
              onClick={() => {
                openPanel('experience')
                setField('experience', [
                  ...data.experience,
                  {
                    id: createId('exp'),
                    company: '',
                    location: '',
                    dates: '',
                    role: '',
                    bullets: [''],
                  },
                ])
              }}
            >
              Add
            </button>
          </>
        }
      >
        {data.experience.map((job) => (
          <div className={cardClass} key={job.id}>
            <label className={fieldClass}>
              Company
              <input
                className={inputClass}
                value={job.company}
                onChange={(event) =>
                  setExperience(job.id, { company: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Location
              <input
                className={inputClass}
                value={job.location}
                onChange={(event) =>
                  setExperience(job.id, { location: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Dates
              <input
                className={inputClass}
                value={job.dates}
                onChange={(event) =>
                  setExperience(job.id, { dates: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Role
              <input
                className={inputClass}
                value={job.role}
                onChange={(event) =>
                  setExperience(job.id, { role: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Highlights (one per line)
              <textarea
                className={`${inputClass} resize-y`}
                rows={4}
                value={job.bullets.join('\n')}
                onChange={(event) =>
                  setExperience(job.id, {
                    bullets: event.target.value.split('\n'),
                  })
                }
              />
            </label>
            <button
              type="button"
              className={ghostButtonClass}
              onClick={() =>
                setField(
                  'experience',
                  data.experience.filter((entry) => entry.id !== job.id),
                )
              }
            >
              Remove
            </button>
          </div>
        ))}
      </EditorSection>

      <EditorSection
        title="Projects"
        open={openPanels.projects}
        onToggle={() => togglePanel('projects')}
        actions={
          <>
            {sectionColorAction('projects')}
            <button
              type="button"
              className={addButtonClass}
              onClick={() => {
                openPanel('projects')
                setField('projects', [
                  ...data.projects,
                  {
                    id: createId('proj'),
                    name: '',
                    details: [''],
                  },
                ])
              }}
            >
              Add
            </button>
          </>
        }
      >
        {data.projects.map((project) => (
          <div className={cardClass} key={project.id}>
            <label className={fieldClass}>
              Project name
              <input
                className={inputClass}
                value={project.name}
                onChange={(event) =>
                  setProject(project.id, { name: event.target.value })
                }
              />
            </label>
            <label className={fieldClass}>
              Details (one per line)
              <textarea
                className={`${inputClass} resize-y`}
                rows={3}
                value={project.details.join('\n')}
                onChange={(event) =>
                  setProject(project.id, {
                    details: event.target.value.split('\n'),
                  })
                }
              />
            </label>
            <button
              type="button"
              className={ghostButtonClass}
              onClick={() =>
                setField(
                  'projects',
                  data.projects.filter((entry) => entry.id !== project.id),
                )
              }
            >
              Remove
            </button>
          </div>
        ))}
      </EditorSection>
    </form>
  )
}
