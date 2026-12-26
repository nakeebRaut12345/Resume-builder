import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 border-b-2 border-[var(--section-color,#dc2626)] pb-1 font-display text-[18px] font-semibold text-[var(--section-color,#dc2626)]'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.5] text-[var(--text-color,#374151)]'

export function ResumeTemplateFourteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white px-11 pt-9 pb-8 font-clean text-[#111827] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header>
        <p className="m-0 text-[11px] font-semibold tracking-[0.28em] text-[var(--accent-color,#dc2626)] uppercase">
          {data.title || 'Your Title'}
        </p>
        <h1 className="mt-1 mb-0 font-display text-[46px] leading-[0.95] font-bold tracking-[-0.03em] text-[var(--name-color,#111827)]">
          {data.name || 'Your Name'}
        </h1>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 text-[12px] leading-[1.5] text-[var(--text-color,#4b5563)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('   /   ')}
          </p>
        ) : null}
      </header>

      <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-color,#374151)]">
          {data.summary}
        </p>
      </section>

      <div className="mt-5 grid flex-1 grid-cols-[1.25fr_0.75fr] gap-8">
        <div>
          <section style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-3.5 first:mt-0" key={job.id}>
                <p className="m-0 font-display text-[16px] font-semibold">{job.role}</p>
                <p className="mt-0.5 mb-1 text-[12px] text-[#6b7280]">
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
                  <p className="m-0 text-[13.5px] font-semibold">{project.name}</p>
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

        <aside className="border-l border-[#e5e7eb] pl-6">
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-3 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-semibold">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#4b5563]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#6b7280]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <ul className="m-0 list-none p-0">
              {data.skills.filter(Boolean).map((skill) => (
                <li key={skill} className="mb-1.5 text-[12.5px] text-[var(--text-color,#374151)]">
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certifications</h2>
              {data.certifications.filter(Boolean).map((item) => (
                <p key={item} className="m-0 mb-1 text-[12.5px] text-[var(--text-color,#374151)]">
                  {item}
                </p>
              ))}
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'languages')}>
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 text-[12.5px] text-[var(--text-color,#374151)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
