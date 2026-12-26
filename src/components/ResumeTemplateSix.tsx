import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateSixProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-2.5 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#0369a1)] uppercase'
const bulletClass =
  "relative mb-1.5 pl-3 text-[12.5px] leading-[1.45] text-[var(--text-color,#334155)] before:absolute before:left-0 before:text-[var(--accent-color,#0ea5e9)] before:content-['▹']"

export function ResumeTemplateSix({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateSixProps) {
  const initials = data.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  const contacts = [
    { label: 'Email', value: data.email },
    { label: 'Phone', value: data.phone },
    { label: 'Location', value: data.location },
    { label: 'Web', value: data.website },
    { label: 'Social', value: data.social },
  ].filter((item) => item.value.trim())

  return (
    <article
      className="grid h-[1123px] w-[794px] grid-cols-[250px_1fr] overflow-hidden bg-white font-tech text-[#0f172a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <aside className="bg-[var(--sidebar-color,#0f172a)] px-6 pt-8 pb-8 text-white">
        <div className="mb-5 flex justify-center">
          {data.photo ? (
            <img
              className="h-[112px] w-[112px] rounded-xl object-cover"
              src={data.photo}
              alt={data.name}
            />
          ) : (
            <div className="flex h-[112px] w-[112px] items-center justify-center rounded-xl bg-[#1e293b] text-[28px] font-bold text-[var(--accent-color,#38bdf8)]">
              {initials || 'YN'}
            </div>
          )}
        </div>

        <section style={sectionStyle(data.colors, 'contact')}>
          <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#38bdf8)] uppercase">
            Contact
          </h2>
          {contacts.map((item) => (
            <div className="mb-2.5" key={item.label}>
              <p className="m-0 text-[11px] tracking-[0.08em] text-[#94a3b8] uppercase">
                {item.label}
              </p>
              <p className="m-0 text-[12.5px] leading-[1.4] break-words">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-6" style={sectionStyle(data.colors, 'skills')}>
          <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#38bdf8)] uppercase">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.filter(Boolean).map((skill) => (
              <span
                key={skill}
                className="rounded bg-white/10 px-2 py-1 text-[11.5px] leading-[1.3] text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {data.languages.filter(Boolean).length > 0 ? (
          <section className="mt-6" style={sectionStyle(data.colors, 'languages')}>
            <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#38bdf8)] uppercase">
              Languages
            </h2>
            <ul className="m-0 list-none p-0">
              {data.languages.filter(Boolean).map((language) => (
                <li key={language} className="mb-1 text-[12.5px]">
                  {language}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </aside>

      <div className="px-8 pt-8 pb-7">
        <header>
          <h1 className="m-0 text-[32px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#0f172a)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-2 mb-0 text-[15px] font-medium text-[var(--accent-color,#0284c7)]">
            {data.title || 'Your Title'}
          </p>
        </header>

        <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
            {data.summary}
          </p>
        </section>

        <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3.5 first:mt-0" key={job.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-[13.5px] font-semibold">{job.role}</p>
                <p className="m-0 shrink-0 text-[11.5px] text-[#64748b]">
                  {job.dates}
                </p>
              </div>
              <p className="mt-0.5 mb-1.5 text-[12.5px] text-[#0369a1]">
                {[job.company, job.location].filter(Boolean).join(' · ')}
              </p>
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

        {data.projects.filter((project) => project.name.trim()).length > 0 ? (
          <section className="mt-5" style={sectionStyle(data.colors, 'projects')}>
            <h2 className={headingClass}>Projects</h2>
            {data.projects
              .filter((project) => project.name.trim())
              .map((project) => (
                <div className="mt-3 first:mt-0" key={project.id}>
                  <p className="m-0 text-[13px] font-semibold">{project.name}</p>
                  <ul className="mt-1 mb-0 list-none p-0">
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

        <section className="mt-5" style={sectionStyle(data.colors, 'education')}>
          <h2 className={headingClass}>Education</h2>
          {data.education.map((item) => (
            <div className="mt-2.5 first:mt-0" key={item.id}>
              <p className="m-0 text-[13px] font-semibold">
                {item.details.filter(Boolean)[0] || item.school}
              </p>
              <p className="mt-0.5 mb-0 text-[12px] text-[#64748b]">
                {[item.school, item.years].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </section>
      </div>
    </article>
  )
}
