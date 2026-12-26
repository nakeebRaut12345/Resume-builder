import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2.5 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#0369a1)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#334155)]'

export function ResumeTemplateFifteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white px-10 pt-9 pb-8 font-tech text-[#0c4a6e] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="rounded-2xl bg-[var(--sidebar-color,#e0f2fe)] px-6 py-5">
        <h1 className="m-0 text-[32px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#0c4a6e)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[15px] font-medium text-[var(--accent-color,#0284c7)]">
          {data.title || 'Your Title'}
        </p>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 text-[12px] leading-[1.5] text-[var(--text-color,#334155)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('  ·  ')}
          </p>
        ) : null}
      </header>

      <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
          {data.summary}
        </p>
      </section>

      <div className="mt-5 grid flex-1 grid-cols-[1.15fr_0.85fr] gap-7">
        <div>
          <section style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-3.5 first:mt-0" key={job.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="m-0 text-[13.5px] font-bold">{job.role}</p>
                  <p className="m-0 shrink-0 text-[11.5px] text-[#64748b]">{job.dates}</p>
                </div>
                <p className="mt-0.5 mb-1 text-[12.5px] text-[#0369a1]">
                  {[job.company, job.location].filter(Boolean).join(' · ')}
                </p>
                <ul className="m-0 list-disc pl-[18px]">
                  {job.bullets.filter(Boolean).map((bullet) => (
                    <li key={bullet} className={bulletClass}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {projects.length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'projects')}>
              <h2 className={headingClass}>Projects</h2>
              {projects.map((project) => (
                <div className="mt-3 first:mt-0" key={project.id}>
                  <p className="m-0 text-[13px] font-bold">{project.name}</p>
                  <ul className="mt-1 mb-0 list-disc pl-[18px]">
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
        </div>

        <aside>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            {data.skills.filter(Boolean).map((skill) => (
              <div className="mb-2.5" key={skill}>
                <p className="m-0 mb-1 text-[12px] text-[var(--text-color,#334155)]">{skill}</p>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#e2e8f0]">
                  <div className="h-full w-full rounded-full bg-[var(--accent-color,#0284c7)]" />
                </div>
              </div>
            ))}
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#475569]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#64748b]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certifications</h2>
              {data.certifications.filter(Boolean).map((item) => (
                <p key={item} className="m-0 mb-1 text-[12.5px] text-[var(--text-color,#334155)]">
                  {item}
                </p>
              ))}
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'languages')}>
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 text-[12.5px] text-[var(--text-color,#334155)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
