import type { ResumeData } from '../types'
import { resumeContacts, resumeInitials, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 font-display text-[16px] font-semibold text-[var(--section-color,#a16207)]'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.5] text-[var(--text-color,#44403c)]'

export function ResumeTemplateThirteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const initials = resumeInitials(data.name)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-[#fafaf9] px-11 pt-10 pb-9 font-executive text-[#1c1917] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="flex items-center gap-6">
        <div className="flex h-[92px] w-[92px] shrink-0 items-center justify-center bg-[var(--sidebar-color,#1c1917)] font-display text-[32px] font-bold text-[var(--accent-color,#d6b36a)]">
          {initials || 'YN'}
        </div>
        <div className="min-w-0">
          <h1 className="m-0 font-display text-[36px] leading-none font-bold text-[var(--name-color,#1c1917)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-2 mb-0 font-sans text-[14px] tracking-[0.12em] text-[var(--accent-color,#a16207)] uppercase">
            {data.title || 'Your Title'}
          </p>
          {contacts.length > 0 ? (
            <p
              className="mt-2 mb-0 font-sans text-[12px] leading-[1.5] text-[var(--text-color,#57534e)]"
              style={sectionStyle(data.colors, 'contact')}
            >
              {contacts.join('  ·  ')}
            </p>
          ) : null}
        </div>
      </header>

      <section className="mt-6" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-color,#44403c)]">
          {data.summary}
        </p>
      </section>

      <div className="mt-6 grid flex-1 grid-cols-[1.2fr_0.8fr] gap-8">
        <div>
          <section style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-3.5 first:mt-0" key={job.id}>
                <p className="m-0 text-[14px] font-bold">{job.role}</p>
                <p className="mt-0.5 mb-1 font-sans text-[12px] text-[#78716c]">
                  {[job.company, job.location, job.dates].filter(Boolean).join(' · ')}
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
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-3 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 font-sans text-[12px] text-[#57534e]">{item.school}</p>
                <p className="mt-0.5 mb-0 font-sans text-[12px] text-[#78716c]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <ul className="m-0 list-none p-0">
              {data.skills.filter(Boolean).map((skill) => (
                <li
                  key={skill}
                  className="mb-1.5 border-b border-[#e7e5e4] pb-1.5 font-sans text-[12.5px] text-[var(--text-color,#44403c)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certifications</h2>
              {data.certifications.filter(Boolean).map((item) => (
                <p key={item} className="m-0 mb-1 font-sans text-[12.5px] text-[var(--text-color,#44403c)]">
                  {item}
                </p>
              ))}
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'languages')}>
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 font-sans text-[12.5px] text-[var(--text-color,#44403c)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
