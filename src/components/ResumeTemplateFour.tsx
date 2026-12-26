import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateFourProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-2 border-b border-[var(--section-color,#2563eb)] pb-1 text-[12px] font-bold tracking-[0.16em] text-[var(--section-color,#2563eb)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#374151)]'

function contactLine(data: ResumeData) {
  return [data.phone, data.email, data.location, data.website, data.social]
    .map((item) => item.trim())
    .filter(Boolean)
}

export function ResumeTemplateFour({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateFourProps) {
  const contacts = contactLine(data)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white px-12 pt-11 pb-10 font-minimal text-[#1f2937] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="border-b-2 border-[var(--accent-color,#2563eb)] pb-4">
        <h1 className="m-0 text-[34px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#111827)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[15px] font-medium text-[var(--accent-color,#2563eb)]">
          {data.title || 'Your Title'}
        </p>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 text-[12px] leading-[1.5] text-[var(--text-color,#4b5563)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('  ·  ')}
          </p>
        ) : null}
      </header>

      <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#374151)]">
          {data.summary}
        </p>
      </section>

      <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
        <h2 className={headingClass}>Work Experience</h2>
        {data.experience.map((job) => (
          <div className="mt-3.5 first:mt-0" key={job.id}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="m-0 text-[13.5px] font-semibold text-[#111827]">
                {job.role}
              </p>
              <p className="m-0 shrink-0 text-[12px] text-[#6b7280]">{job.dates}</p>
            </div>
            <p className="mt-0.5 mb-1.5 text-[12.5px] text-[#4b5563]">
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

      {data.projects.filter((project) => project.name.trim()).length > 0 ? (
        <section className="mt-5" style={sectionStyle(data.colors, 'projects')}>
          <h2 className={headingClass}>Projects</h2>
          {data.projects
            .filter((project) => project.name.trim())
            .map((project) => (
              <div className="mt-3 first:mt-0" key={project.id}>
                <p className="m-0 text-[13px] font-semibold text-[#111827]">
                  {project.name}
                </p>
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
            <div className="mt-2.5 first:mt-0" key={item.id}>
              <p className="m-0 text-[13px] font-semibold text-[#111827]">
                {item.details.filter(Boolean)[0] || item.school}
              </p>
              <p className="mt-0.5 mb-0 text-[12px] text-[#4b5563]">
                {[item.school, item.location].filter(Boolean).join(' · ')}
              </p>
              <p className="mt-0.5 mb-0 text-[12px] text-[#6b7280]">{item.years}</p>
            </div>
          ))}
        </section>

        <div>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#374151)]">
              {data.skills.filter(Boolean).join(' · ')}
            </p>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section
              className="mt-4"
              style={sectionStyle(data.colors, 'certifications')}
            >
              <h2 className={headingClass}>Certifications</h2>
              <ul className="m-0 list-disc pl-[18px]">
                {data.certifications.filter(Boolean).map((item) => (
                  <li key={item} className={bulletClass}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section
              className="mt-4"
              style={sectionStyle(data.colors, 'languages')}
            >
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#374151)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  )
}
