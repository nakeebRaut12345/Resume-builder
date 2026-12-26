import type { ResumeData } from '../types'
import { resumeInitials, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2.5 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#9d174d)] uppercase'
const bulletClass =
  "relative mb-1.5 pl-3 text-[12.5px] leading-[1.45] text-[var(--text-color,#1f2937)] before:absolute before:left-0 before:text-[var(--accent-color,#be185d)] before:content-['•']"

export function ResumeTemplateTwelve({ data, sheetId = 'resume-sheet' }: Props) {
  const initials = resumeInitials(data.name)
  const projects = visibleProjects(data)
  const contacts = [
    { label: 'Phone', value: data.phone },
    { label: 'Email', value: data.email },
    { label: 'Location', value: data.location },
    { label: 'Web', value: data.website },
    { label: 'Social', value: data.social },
  ].filter((item) => item.value.trim())

  return (
    <article
      className="grid h-[1123px] w-[794px] grid-cols-[250px_1fr] overflow-hidden bg-white font-clean text-[#1f2937] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <aside className="bg-[var(--sidebar-color,#831843)] px-6 pt-8 pb-8 text-white">
        <div className="mb-5 flex justify-center">
          {data.photo ? (
            <img
              className="h-[118px] w-[118px] rounded-full object-cover"
              src={data.photo}
              alt={data.name}
            />
          ) : (
            <div className="flex h-[118px] w-[118px] items-center justify-center rounded-full bg-white/15 text-[30px] font-bold">
              {initials || 'YN'}
            </div>
          )}
        </div>
        <h1 className="m-0 text-center text-[24px] leading-[1.15] font-bold text-[var(--name-color,#ffffff)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-center text-[13px] text-white/80">
          {data.title || 'Your Title'}
        </p>

        <section className="mt-7" style={sectionStyle(data.colors, 'contact')}>
          <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#fbcfe8)] uppercase">
            Contact
          </h2>
          {contacts.map((item) => (
            <div className="mb-2.5" key={item.label}>
              <p className="m-0 text-[10.5px] tracking-[0.08em] text-white/60 uppercase">
                {item.label}
              </p>
              <p className="m-0 text-[12.5px] leading-[1.4] break-words">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-6" style={sectionStyle(data.colors, 'skills')}>
          <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#fbcfe8)] uppercase">
            Skills
          </h2>
          <ul className="m-0 list-none p-0">
            {data.skills.filter(Boolean).map((skill) => (
              <li key={skill} className="mb-1.5 text-[12.5px]">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {data.languages.filter(Boolean).length > 0 ? (
          <section className="mt-6" style={sectionStyle(data.colors, 'languages')}>
            <h2 className="mt-0 mb-3 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#fbcfe8)] uppercase">
              Languages
            </h2>
            {data.languages.filter(Boolean).map((language) => (
              <p key={language} className="m-0 mb-1 text-[12.5px]">
                {language}
              </p>
            ))}
          </section>
        ) : null}
      </aside>

      <div className="px-8 pt-8 pb-7">
        <section style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#1f2937)]">
            {data.summary}
          </p>
        </section>

        <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>Work Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3.5 first:mt-0" key={job.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-[13.5px] font-bold">{job.role}</p>
                <p className="m-0 shrink-0 text-[11.5px] text-[#6b7280]">{job.dates}</p>
              </div>
              <p className="mt-0.5 mb-1.5 text-[12.5px] text-[var(--accent-color,#be185d)]">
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

        <section className="mt-5" style={sectionStyle(data.colors, 'education')}>
          <h2 className={headingClass}>Education</h2>
          {data.education.map((item) => (
            <div className="mt-2.5 first:mt-0" key={item.id}>
              <p className="m-0 text-[13px] font-bold">
                {item.details.filter(Boolean)[0] || item.school}
              </p>
              <p className="mt-0.5 mb-0 text-[12px] text-[#4b5563]">
                {[item.school, item.years, item.location].filter(Boolean).join(' · ')}
              </p>
            </div>
          ))}
        </section>

        {data.certifications.filter(Boolean).length > 0 ? (
          <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
            <h2 className={headingClass}>Certifications</h2>
            <p className="m-0 text-[12.5px] text-[var(--text-color,#1f2937)]">
              {data.certifications.filter(Boolean).join(' · ')}
            </p>
          </section>
        ) : null}
      </div>
    </article>
  )
}
