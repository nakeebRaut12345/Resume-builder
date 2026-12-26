import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateEightProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-2.5 inline-block border-b-2 border-[var(--section-color,#4f46e5)] pb-1 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#4f46e5)] uppercase'
const bulletClass =
  "relative mb-1.5 pl-3 text-[12.5px] leading-[1.45] text-[var(--text-color,#3f3f46)] before:absolute before:left-0 before:text-[var(--accent-color,#4f46e5)] before:content-['•']"

export function ResumeTemplateEight({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateEightProps) {
  const initials = data.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  const contacts = [
    data.email,
    data.phone,
    data.location,
    data.website,
    data.social,
  ].filter((item) => item.trim())

  return (
    <article
      className="relative flex h-[1123px] w-[794px] overflow-hidden bg-white font-sans text-[#27272a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <div className="w-3 shrink-0 bg-[var(--accent-color,#4f46e5)]" />
      <div className="flex min-w-0 flex-1 flex-col px-9 pt-9 pb-8">
        <header className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="m-0 text-[12px] font-semibold tracking-[0.22em] text-[var(--accent-color,#4f46e5)] uppercase">
              {data.title || 'Your Title'}
            </p>
            <h1 className="mt-2 mb-0 text-[38px] leading-[0.95] font-bold tracking-[-0.04em] text-[var(--name-color,#18181b)]">
              {data.name || 'Your Name'}
            </h1>
            {contacts.length > 0 ? (
              <p
                className="mt-3 mb-0 text-[12px] leading-[1.55] text-[var(--text-color,#52525b)]"
                style={sectionStyle(data.colors, 'contact')}
              >
                {contacts.join('  ·  ')}
              </p>
            ) : null}
          </div>
          {data.photo ? (
            <img
              className="h-[108px] w-[108px] shrink-0 rounded-2xl object-cover"
              src={data.photo}
              alt={data.name}
            />
          ) : (
            <div className="flex h-[108px] w-[108px] shrink-0 items-center justify-center rounded-2xl bg-[var(--sidebar-color,#eef2ff)] text-[28px] font-bold text-[var(--accent-color,#4f46e5)]">
              {initials || 'YN'}
            </div>
          )}
        </header>

        <section className="mt-6" style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#3f3f46)]">
            {data.summary}
          </p>
        </section>

        <div className="mt-5 grid flex-1 grid-cols-[1.15fr_0.85fr] gap-7">
          <div>
            <section style={sectionStyle(data.colors, 'experience')}>
              <h2 className={headingClass}>Work Experience</h2>
              {data.experience.map((job) => (
                <div className="mt-3.5 first:mt-0" key={job.id}>
                  <p className="m-0 text-[13.5px] font-bold text-[#18181b]">
                    {job.role}
                  </p>
                  <p className="mt-0.5 mb-0 text-[12.5px] text-[#3f3f46]">
                    {job.company}
                  </p>
                  <p className="mt-0.5 mb-1.5 text-[12px] text-[#71717a]">
                    {[job.dates, job.location].filter(Boolean).join(' · ')}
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
          </div>

          <aside>
            <section style={sectionStyle(data.colors, 'skills')}>
              <h2 className={headingClass}>Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {data.skills.filter(Boolean).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[var(--sidebar-color,#eef2ff)] px-2 py-1 text-[11.5px] text-[#312e81]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {data.projects.filter((project) => project.name.trim()).length > 0 ? (
              <section
                className="mt-5"
                style={sectionStyle(data.colors, 'projects')}
              >
                <h2 className={headingClass}>Projects</h2>
                {data.projects
                  .filter((project) => project.name.trim())
                  .map((project) => (
                    <div className="mt-3 first:mt-0" key={project.id}>
                      <p className="m-0 text-[13px] font-bold">{project.name}</p>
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

            <section
              className="mt-5"
              style={sectionStyle(data.colors, 'education')}
            >
              <h2 className={headingClass}>Education</h2>
              {data.education.map((item) => (
                <div className="mt-3 first:mt-0" key={item.id}>
                  <p className="m-0 text-[13px] font-bold">
                    {item.details.filter(Boolean)[0] || item.school}
                  </p>
                  <p className="mt-0.5 mb-0 text-[12px] text-[#52525b]">
                    {item.school}
                  </p>
                  <p className="mt-0.5 mb-0 text-[12px] text-[#71717a]">
                    {[item.years, item.location].filter(Boolean).join(' · ')}
                  </p>
                </div>
              ))}
            </section>

            {data.certifications.filter(Boolean).length > 0 ? (
              <section
                className="mt-5"
                style={sectionStyle(data.colors, 'certifications')}
              >
                <h2 className={headingClass}>Certifications</h2>
                <ul className="m-0 list-none p-0">
                  {data.certifications.filter(Boolean).map((item) => (
                    <li key={item} className={bulletClass}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    </article>
  )
}
