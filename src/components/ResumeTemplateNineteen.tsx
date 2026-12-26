import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#9a3412)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#3f3f46)]'

export function ResumeTemplateNineteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white font-clean text-[#3f3f46] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="bg-[var(--sidebar-color,#9a3412)] px-10 py-8 text-white">
        <h1 className="m-0 text-[36px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#ffffff)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[15px] text-[#ffedd5]">{data.title || 'Your Title'}</p>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 text-[12.5px] leading-[1.5]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('  ·  ')}
          </p>
        ) : null}
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_220px] gap-8 px-10 pt-6 pb-8">
        <div>
          <section style={sectionStyle(data.colors, 'summary')}>
            <h2 className={headingClass}>Profile Summary</h2>
            <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#3f3f46)]">
              {data.summary}
            </p>
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-3 first:mt-0" key={job.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="m-0 text-[13.5px] font-bold text-[#1c1917]">{job.role}</p>
                  <p className="m-0 shrink-0 text-[12px] text-[var(--accent-color,#c2410c)]">
                    {job.dates}
                  </p>
                </div>
                <p className="mt-0.5 mb-1 text-[12.5px] text-[#57534e]">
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
                <div className="mt-2.5 first:mt-0" key={project.id}>
                  <p className="m-0 text-[13px] font-bold text-[#1c1917]">{project.name}</p>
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
            <div className="flex flex-wrap gap-1.5">
              {data.skills.filter(Boolean).map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center justify-center rounded-full bg-[#fff7ed] px-2.5 py-1 text-[12px] leading-none text-[#9a3412]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold text-[#1c1917]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#57534e]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#78716c]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
              <h2 className={headingClass}>Certifications</h2>
              <p className="m-0 text-[12.5px] leading-[1.5] text-[var(--text-color,#3f3f46)]">
                {data.certifications.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section className="mt-5" style={sectionStyle(data.colors, 'languages')}>
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 text-[12.5px] leading-[1.5] text-[var(--text-color,#3f3f46)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
