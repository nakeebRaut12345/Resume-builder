import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 border-b border-[var(--section-color,#9f1239)] pb-1 font-display text-[15px] font-semibold text-[var(--section-color,#9f1239)]'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.5] text-[var(--text-color,#334155)]'

export function ResumeTemplateNine({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-[#f8fafc] px-12 pt-10 pb-9 font-executive text-[#1e293b] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="border-b-2 border-[var(--accent-color,#9f1239)] pb-4">
        <p className="m-0 font-sans text-[11px] tracking-[0.22em] text-[var(--accent-color,#9f1239)] uppercase">
          Curriculum Vitae
        </p>
        <h1 className="mt-2 mb-0 font-display text-[34px] leading-none font-bold text-[var(--name-color,#1e3a5f)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[15px] text-[#475569]">{data.title || 'Your Title'}</p>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 font-sans text-[12px] leading-[1.5] text-[var(--text-color,#475569)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('  ·  ')}
          </p>
        ) : null}
      </header>

      <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-color,#334155)]">
          {data.summary}
        </p>
      </section>

      <section className="mt-5" style={sectionStyle(data.colors, 'education')}>
        <h2 className={headingClass}>Education</h2>
        {data.education.map((item) => (
          <div className="mt-2.5 first:mt-0" key={item.id}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="m-0 text-[13.5px] font-bold text-[#1e3a5f]">
                {item.details.filter(Boolean)[0] || item.school}
              </p>
              <p className="m-0 shrink-0 font-sans text-[12px] text-[#64748b]">{item.years}</p>
            </div>
            <p className="mt-0.5 mb-0 font-sans text-[12.5px] text-[#475569]">
              {[item.school, item.location].filter(Boolean).join(' · ')}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
        <h2 className={headingClass}>Research & Experience</h2>
        {data.experience.map((job) => (
          <div className="mt-3 first:mt-0" key={job.id}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="m-0 text-[13.5px] font-bold text-[#1e3a5f]">{job.role}</p>
              <p className="m-0 shrink-0 font-sans text-[12px] text-[#64748b]">{job.dates}</p>
            </div>
            <p className="mt-0.5 mb-1 font-sans text-[12.5px] italic text-[#475569]">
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
          <h2 className={headingClass}>Selected Work</h2>
          {projects.map((project) => (
            <div className="mt-2.5 first:mt-0" key={project.id}>
              <p className="m-0 text-[13px] font-bold text-[#1e3a5f]">{project.name}</p>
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

      <div className="mt-5 grid grid-cols-3 gap-6">
        <section style={sectionStyle(data.colors, 'skills')}>
          <h2 className={headingClass}>Skills</h2>
          <p className="m-0 font-sans text-[12px] leading-[1.55] text-[var(--text-color,#334155)]">
            {data.skills.filter(Boolean).join(' · ')}
          </p>
        </section>
        {data.certifications.filter(Boolean).length > 0 ? (
          <section style={sectionStyle(data.colors, 'certifications')}>
            <h2 className={headingClass}>Certifications</h2>
            <ul className="m-0 list-disc pl-[16px]">
              {data.certifications.filter(Boolean).map((item) => (
                <li key={item} className="mb-1 font-sans text-[12px] text-[var(--text-color,#334155)]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {data.languages.filter(Boolean).length > 0 ? (
          <section style={sectionStyle(data.colors, 'languages')}>
            <h2 className={headingClass}>Languages</h2>
            <p className="m-0 font-sans text-[12px] leading-[1.55] text-[var(--text-color,#334155)]">
              {data.languages.filter(Boolean).join(' · ')}
            </p>
          </section>
        ) : null}
      </div>
    </article>
  )
}
