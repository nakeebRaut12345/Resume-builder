import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 border-b border-[var(--section-color,#1e3a8a)] pb-1 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#1e3a8a)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#334155)]'

export function ResumeTemplateTwenty({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-[#f8f5ef] px-11 pt-10 pb-8 font-minimal text-[#1e293b] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="border-b-[3px] border-[var(--accent-color,#1e3a8a)] pb-4">
        <h1 className="m-0 font-executive text-[36px] leading-none font-bold text-[var(--name-color,#0f172a)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[14px] tracking-[0.08em] text-[var(--accent-color,#1e3a8a)] uppercase">
          {data.title || 'Your Title'}
        </p>
        {contacts.length > 0 ? (
          <p
            className="mt-2 mb-0 text-[12.5px] leading-[1.5]"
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

      <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
        <h2 className={headingClass}>Work Experience</h2>
        {data.experience.map((job) => (
          <div className="mt-3 grid grid-cols-[148px_1fr] gap-4 first:mt-0" key={job.id}>
            <p className="m-0 text-[12px] leading-[1.4] text-[#1e3a8a]">{job.dates}</p>
            <div>
              <p className="m-0 text-[13.5px] font-bold text-[#0f172a]">{job.role}</p>
              <p className="mt-0.5 mb-1 text-[12.5px] text-[#475569]">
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
          </div>
        ))}
      </section>

      {projects.length > 0 ? (
        <section className="mt-5" style={sectionStyle(data.colors, 'projects')}>
          <h2 className={headingClass}>Projects</h2>
          {projects.map((project) => (
            <div className="mt-2.5 first:mt-0" key={project.id}>
              <p className="m-0 text-[13px] font-bold text-[#0f172a]">{project.name}</p>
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

      <div className="mt-5 grid grid-cols-2 gap-8">
        <section style={sectionStyle(data.colors, 'education')}>
          <h2 className={headingClass}>Education</h2>
          {data.education.map((item) => (
            <div className="mt-2.5 grid grid-cols-[92px_1fr] gap-3 first:mt-0" key={item.id}>
              <p className="m-0 text-[12px] text-[#1e3a8a]">{item.years}</p>
              <div>
                <p className="m-0 text-[13px] font-bold text-[#0f172a]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#475569]">
                  {[item.school, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            </div>
          ))}
        </section>

        <section style={sectionStyle(data.colors, 'skills')}>
          <h2 className={headingClass}>Skills</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
            {data.skills.filter(Boolean).join(' · ')}
          </p>
        </section>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-8">
        {data.certifications.filter(Boolean).length > 0 ? (
          <section style={sectionStyle(data.colors, 'certifications')}>
            <h2 className={headingClass}>Certifications</h2>
            <p className="m-0 text-[12.5px] leading-[1.5] text-[var(--text-color,#334155)]">
              {data.certifications.filter(Boolean).join(' · ')}
            </p>
          </section>
        ) : null}
        {data.languages.filter(Boolean).length > 0 ? (
          <section style={sectionStyle(data.colors, 'languages')}>
            <h2 className={headingClass}>Languages</h2>
            <p className="m-0 text-[12.5px] leading-[1.5] text-[var(--text-color,#334155)]">
              {data.languages.filter(Boolean).join(' · ')}
            </p>
          </section>
        ) : null}
      </div>
    </article>
  )
}
