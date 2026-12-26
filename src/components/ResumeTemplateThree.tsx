import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateThreeProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-3 inline-block border-b-2 border-[var(--section-color,#8e5298)] pb-1 text-[13px] font-bold tracking-[0.08em] text-[var(--section-color,#8e5298)] uppercase'
const titleClass = 'm-0 text-[13.5px] font-bold text-[#1f1f1f]'
const metaClass = 'mt-0.5 mb-1.5 text-xs text-[#555]'
const bulletClass =
  "relative mb-[5px] pl-3 text-xs leading-[1.45] text-[var(--text-color,#3d3d3d)] before:absolute before:left-0 before:text-[#8e5298] before:content-['•']"

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[13px] w-[13px]">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
      />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[13px] w-[13px]">
      <path
        fill="currentColor"
        d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v14h10V5H7zm5 15.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[13px] w-[13px]">
      <path
        fill="currentColor"
        d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[13px] w-[13px]">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 9h-3.2a15.4 15.4 0 0 0-1.3-5 8 8 0 0 1 4.5 5zM12 4c.9 1.2 1.7 3.1 2.1 5H9.9C10.3 7.1 11.1 5.2 12 4zM4.1 13h3.2c.2 1.8.7 3.5 1.3 5a8 8 0 0 1-4.5-5zm3.2-2H4.1a8 8 0 0 1 4.5-5c-.6 1.5-1.1 3.2-1.3 5zM12 20c-.9-1.2-1.7-3.1-2.1-5h4.2c-.4 1.9-1.2 3.8-2.1 5zm2.5-7h-5c.1-1.1.3-2.1.6-3h3.8c.3.9.5 1.9.6 3zm.9 5c.6-1.5 1.1-3.2 1.3-5h3.2a8 8 0 0 1-4.5 5z"
      />
    </svg>
  )
}

function SocialIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[13px] w-[13px]">
      <path
        fill="currentColor"
        d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.8A2 2 0 1 0 14 12a2 2 0 0 0-2-2zm4.7-2.9a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9z"
      />
    </svg>
  )
}

function splitCert(value: string) {
  const [title, date] = value.split(/\s+\|\s+/)
  return { title: title.trim(), date: date?.trim() ?? '' }
}

function parseLanguage(value: string) {
  const [name, level] = value.split(/\s*:\s*/)
  return {
    name: name.trim(),
    fill: languageFill(level?.trim() ?? ''),
  }
}

function languageFill(level: string) {
  const normalized = level.toLowerCase()
  if (!normalized) return 88
  if (normalized.includes('native') || normalized.includes('fluent')) return 100
  if (normalized.includes('intermediate')) return 72
  if (normalized.includes('basic')) return 42
  const numeric = Number.parseInt(normalized, 10)
  if (!Number.isNaN(numeric)) return Math.min(100, Math.max(8, numeric))
  return 80
}

function metaLine(dates: string, location: string) {
  return [dates, location].filter(Boolean).join(' | ')
}

export function ResumeTemplateThree({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateThreeProps) {
  const initials = data.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  const contacts = [
    { icon: <MailIcon />, value: data.email },
    { icon: <PhoneIcon />, value: data.phone },
    { icon: <PinIcon />, value: data.location },
    { icon: <GlobeIcon />, value: data.website },
    { icon: <SocialIcon />, value: data.social },
  ].filter((item) => item.value.trim())

  return (
    <article
      className="flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white font-creative text-[var(--text-color,#3d3d3d)] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="grid grid-cols-[132px_1fr] items-start gap-[22px] bg-[var(--sidebar-color,#1a2f3d)] px-8 pt-7 pb-6 text-white">
        <div className="h-[118px] w-[118px]">
          {data.photo ? (
            <img
              className="h-[118px] w-[118px] rounded-2xl border-[3px] border-[#c3a6c8] bg-[#d9d9d9] object-cover"
              src={data.photo}
              alt={data.name}
            />
          ) : (
            <div className="flex h-[118px] w-[118px] items-center justify-center rounded-2xl border-[3px] border-[#c3a6c8] bg-[#2b4556] text-[32px] font-bold text-white">
              {initials || 'YN'}
            </div>
          )}
        </div>
        <div style={sectionStyle(data.colors, 'summary')}>
          <h1 className="mt-0.5 mb-1 text-[30px] leading-[1.1] font-bold text-[var(--name-color,#fff)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-0 mb-2.5 text-[15px] font-medium text-[#d5dee4]">
            {data.title || 'Your Title'}
          </p>
          <p className="m-0 text-xs leading-[1.5] text-[var(--section-color,#d7e3ea)]">
            {data.summary}
          </p>
        </div>
      </header>

      <div
        className="flex flex-wrap justify-center gap-x-[18px] gap-y-2 bg-[var(--accent-color,#d1e1eb)] px-6 py-2.5 text-xs text-[#3d4c57]"
        style={sectionStyle(data.colors, 'contact')}
      >
        {contacts.map((item) => (
          <span className="inline-flex items-center gap-1.5" key={item.value}>
            <span className="inline-flex h-[13px] w-[13px] text-[var(--section-color,#8e5298)]">
              {item.icon}
            </span>
            {item.value}
          </span>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-7 px-8 pt-[22px] pb-7">
        <div>
          <section style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-3.5 first:mt-0" key={job.id}>
                <p className={titleClass}>{job.role}</p>
                <p className="mt-0.5 mb-0 text-[12.5px] text-[#333]">{job.company}</p>
                <p className={metaClass}>{metaLine(job.dates, job.location)}</p>
                <ul className="m-0 list-none p-0">
                  {job.bullets.filter(Boolean).map((bullet) => (
                    <li key={bullet} className={bulletClass}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-[22px]" style={sectionStyle(data.colors, 'languages')}>
            <h2 className={headingClass}>Languages</h2>
            <div className="grid grid-cols-2 gap-x-[18px] gap-y-3">
              {data.languages.filter(Boolean).map((language) => {
                const parsed = parseLanguage(language)
                return (
                  <div key={language}>
                    <p className="mt-0 mb-1.5 text-[12.5px] font-semibold text-[#222]">
                      {parsed.name}
                    </p>
                    <div className="h-2 overflow-hidden rounded-full bg-[#9abdd4]">
                      <span
                        className="block h-full rounded-full bg-[var(--sidebar-color,#1a2f3d)]"
                        style={{ width: `${parsed.fill}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <aside>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <div className="flex flex-wrap gap-[7px]">
              {data.skills.filter(Boolean).map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-[var(--sidebar-color,#1a2f3d)] px-[9px] py-[5px] text-[11.5px] leading-[1.3] text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-[22px]" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certificates</h2>
              {data.certifications.filter(Boolean).map((item) => {
                const cert = splitCert(item)
                return (
                  <div className="mt-3.5 first:mt-0" key={item}>
                    <p className={titleClass}>{cert.title}</p>
                    {cert.date ? <p className={metaClass}>{cert.date}</p> : null}
                  </div>
                )
              })}
            </section>
          ) : null}

          <section className="mt-[22px]" style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-3.5 first:mt-0" key={item.id}>
                <p className={titleClass}>
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12.5px] text-[#333]">{item.school}</p>
                <p className={metaClass}>{metaLine(item.years, item.location)}</p>
              </div>
            ))}
          </section>

          {data.projects.filter((project) => project.name.trim()).length > 0 ? (
            <section className="mt-[22px]" style={sectionStyle(data.colors, 'projects')}>
              <h2 className={headingClass}>Projects</h2>
              {data.projects
                .filter((project) => project.name.trim())
                .map((project) => (
                  <div className="mt-3.5 first:mt-0" key={project.id}>
                    <p className={titleClass}>{project.name}</p>
                    <ul className="m-0 list-none p-0">
                      {project.details.filter(Boolean).map((detail) => (
                        <li key={detail} className={bulletClass}>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
