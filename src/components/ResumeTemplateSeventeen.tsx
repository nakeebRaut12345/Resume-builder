import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 text-[11px] font-bold tracking-[0.2em] text-[var(--section-color,#a16207)] uppercase'
const bulletClass =
  "relative mb-1.5 pl-3 text-[12.5px] leading-[1.5] text-[var(--text-color,#334155)] before:absolute before:left-0 before:text-[var(--accent-color,#d4af37)] before:content-['–']"

export function ResumeTemplateSeventeen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white font-clean text-[#0f172a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="bg-[var(--sidebar-color,#0b1220)] px-11 pt-10 pb-8">
        <p className="m-0 text-[11px] tracking-[0.28em] text-[var(--accent-color,#d4af37)] uppercase">
          {data.title || 'Your Title'}
        </p>
        <h1 className="mt-2 mb-0 font-display text-[38px] leading-none font-bold text-[var(--name-color,#f8fafc)]">
          {data.name || 'Your Name'}
        </h1>
        {contacts.length > 0 ? (
          <p
            className="mt-4 mb-0 text-[12px] leading-[1.5] text-[#cbd5e1]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('   ·   ')}
          </p>
        ) : null}
      </header>

      <div className="flex flex-1 flex-col px-11 pt-6 pb-8">
        <section style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--text-color,#334155)]">
            {data.summary}
          </p>
        </section>

        <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3.5 first:mt-0" key={job.id}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="m-0 text-[14px] font-bold">{job.role}</p>
                <p className="m-0 shrink-0 text-[12px] text-[#64748b]">{job.dates}</p>
              </div>
              <p className="mt-0.5 mb-1.5 text-[12.5px] text-[var(--accent-color,#a16207)]">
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

        {projects.length > 0 ? (
          <section className="mt-5" style={sectionStyle(data.colors, 'projects')}>
            <h2 className={headingClass}>Projects</h2>
            {projects.map((project) => (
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

        <div className="mt-5 grid grid-cols-3 gap-6">
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[12.5px] font-bold">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#475569]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[11.5px] text-[#64748b]">{item.years}</p>
              </div>
            ))}
          </section>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
              {data.skills.filter(Boolean).join(' · ')}
            </p>
          </section>
          <div>
            {data.certifications.filter(Boolean).length > 0 ? (
              <section style={sectionStyle(data.colors, 'certifications')}>
                <h2 className={headingClass}>Certifications</h2>
                <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
                  {data.certifications.filter(Boolean).join(' · ')}
                </p>
              </section>
            ) : null}
            {data.languages.filter(Boolean).length > 0 ? (
              <section
                className={data.certifications.filter(Boolean).length > 0 ? 'mt-4' : ''}
                style={sectionStyle(data.colors, 'languages')}
              >
                <h2 className={headingClass}>Languages</h2>
                <p className="m-0 text-[12.5px] text-[var(--text-color,#334155)]">
                  {data.languages.filter(Boolean).join(' · ')}
                </p>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
