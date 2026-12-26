import type { ResumeData } from '../types'
import { resumeContacts, resumeInitials, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 text-[12px] font-bold tracking-[0.12em] text-[var(--section-color,#7c3aed)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#4b5563)]'

export function ResumeTemplateSixteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const initials = resumeInitials(data.name)
  const projects = visibleProjects(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-[#faf5ff] px-9 pt-8 pb-8 font-clean text-[#4c1d95] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="flex items-center gap-5 rounded-[24px] bg-white px-6 py-5">
        {data.photo ? (
          <img
            className="h-[92px] w-[92px] rounded-[22px] object-cover"
            src={data.photo}
            alt={data.name}
          />
        ) : (
          <div className="flex h-[92px] w-[92px] items-center justify-center rounded-[22px] bg-[var(--sidebar-color,#ede9fe)] text-[26px] font-bold text-[var(--accent-color,#7c3aed)]">
            {initials || 'YN'}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="m-0 text-[30px] leading-none font-bold text-[var(--name-color,#4c1d95)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-2 mb-0 text-[14px] text-[var(--accent-color,#7c3aed)]">
            {data.title || 'Your Title'}
          </p>
          {contacts.length > 0 ? (
            <p
              className="mt-2 mb-0 text-[12px] leading-[1.5] text-[var(--text-color,#6b7280)]"
              style={sectionStyle(data.colors, 'contact')}
            >
              {contacts.join('  ·  ')}
            </p>
          ) : null}
        </div>
      </header>

      <section className="mt-4 rounded-[20px] bg-white px-5 py-4" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#4b5563)]">
          {data.summary}
        </p>
      </section>

      <div className="mt-4 grid flex-1 grid-cols-[1.15fr_0.85fr] gap-4">
        <section className="rounded-[20px] bg-white px-5 py-4" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>Work Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3 first:mt-0" key={job.id}>
              <p className="m-0 text-[13.5px] font-bold text-[#4c1d95]">{job.role}</p>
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

        <div className="flex flex-col gap-4">
          <section className="rounded-[20px] bg-white px-5 py-4" style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {data.skills.filter(Boolean).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[var(--sidebar-color,#ede9fe)] px-2.5 py-1 text-[11.5px] text-[#5b21b6]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-[20px] bg-white px-5 py-4" style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold text-[#4c1d95]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#6b7280]">
                  {[item.school, item.years].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          {projects.length > 0 ? (
            <section className="rounded-[20px] bg-white px-5 py-4" style={sectionStyle(data.colors, 'projects')}>
              <h2 className={headingClass}>Projects</h2>
              {projects.map((project) => (
                <div className="mt-2 first:mt-0" key={project.id}>
                  <p className="m-0 text-[13px] font-bold text-[#4c1d95]">{project.name}</p>
                  <p className="mt-0.5 mb-0 text-[12px] text-[var(--text-color,#4b5563)]">
                    {project.details.filter(Boolean).join(' ')}
                  </p>
                </div>
              ))}
            </section>
          ) : null}

          {data.certifications.filter(Boolean).length > 0 || data.languages.filter(Boolean).length > 0 ? (
            <section className="rounded-[20px] bg-white px-5 py-4">
              {data.certifications.filter(Boolean).length > 0 ? (
                <div style={sectionStyle(data.colors, 'certifications')}>
                  <h2 className={headingClass}>Certifications</h2>
                  <p className="m-0 text-[12.5px] text-[var(--text-color,#4b5563)]">
                    {data.certifications.filter(Boolean).join(' · ')}
                  </p>
                </div>
              ) : null}
              {data.languages.filter(Boolean).length > 0 ? (
                <div
                  className={data.certifications.filter(Boolean).length > 0 ? 'mt-3' : ''}
                  style={sectionStyle(data.colors, 'languages')}
                >
                  <h2 className={headingClass}>Languages</h2>
                  <p className="m-0 text-[12.5px] text-[var(--text-color,#4b5563)]">
                    {data.languages.filter(Boolean).join(' · ')}
                  </p>
                </div>
              ) : null}
            </section>
          ) : null}
        </div>
      </div>
    </article>
  )
}
