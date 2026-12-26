import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-1.5 text-[11px] font-bold tracking-[0.16em] text-[var(--section-color,#b45309)] uppercase'
const bulletClass =
  'mb-0.5 text-[11.5px] leading-[1.4] text-[var(--text-color,#374151)]'

export function ResumeTemplateEleven({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white px-10 pt-8 pb-8 font-minimal text-[#111827] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="flex items-end justify-between gap-6 border-b-2 border-[var(--accent-color,#b45309)] pb-3">
        <div>
          <h1 className="m-0 text-[28px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#111827)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-1.5 mb-0 text-[13px] font-medium text-[var(--accent-color,#b45309)]">
            {data.title || 'Your Title'}
          </p>
        </div>
        {contacts.length > 0 ? (
          <p
            className="m-0 max-w-[340px] text-right text-[11px] leading-[1.45] text-[var(--text-color,#4b5563)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join(' · ')}
          </p>
        ) : null}
      </header>

      <section className="mt-4" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[12px] leading-[1.45] text-[var(--text-color,#374151)]">
          {data.summary}
        </p>
      </section>

      <section className="mt-4" style={sectionStyle(data.colors, 'experience')}>
        <h2 className={headingClass}>Work Experience</h2>
        {data.experience.map((job) => (
          <div className="mt-2.5 first:mt-0" key={job.id}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="m-0 text-[12.5px] font-semibold">
                {job.role}
                <span className="font-normal text-[#4b5563]">
                  {' '}
                  · {[job.company, job.location].filter(Boolean).join(', ')}
                </span>
              </p>
              <p className="m-0 shrink-0 text-[11px] text-[#6b7280]">{job.dates}</p>
            </div>
            <ul className="mt-1 mb-0 list-disc pl-[16px]">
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
        <section className="mt-4" style={sectionStyle(data.colors, 'projects')}>
          <h2 className={headingClass}>Projects</h2>
          {projects.map((project) => (
            <div className="mt-2 first:mt-0" key={project.id}>
              <p className="m-0 text-[12.5px] font-semibold">{project.name}</p>
              <ul className="mt-0.5 mb-0 list-disc pl-[16px]">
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

      <div className="mt-4 grid grid-cols-2 gap-6">
        <section style={sectionStyle(data.colors, 'education')}>
          <h2 className={headingClass}>Education</h2>
          {data.education.map((item) => (
            <div className="mt-2 first:mt-0" key={item.id}>
              <p className="m-0 text-[12.5px] font-semibold">
                {item.details.filter(Boolean)[0] || item.school}
              </p>
              <p className="mt-0.5 mb-0 text-[11.5px] text-[#4b5563]">
                {[item.school, item.years, item.location].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </section>
        <div>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <p className="m-0 text-[12px] leading-[1.45] text-[var(--text-color,#374151)]">
              {data.skills.filter(Boolean).join(' · ')}
            </p>
          </section>
          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-3" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certifications</h2>
              <p className="m-0 text-[12px] leading-[1.45] text-[var(--text-color,#374151)]">
                {data.certifications.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
          {data.languages.filter(Boolean).length > 0 ? (
            <section className="mt-3" style={sectionStyle(data.colors, 'languages')}>
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 text-[12px] text-[var(--text-color,#374151)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  )
}
