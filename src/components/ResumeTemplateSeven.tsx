import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateSevenProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-3 text-[13px] font-bold tracking-[0.12em] text-[var(--section-color,#0f766e)] uppercase'

export function ResumeTemplateSeven({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateSevenProps) {
  const contacts = [data.phone, data.email, data.location, data.website]
    .map((item) => item.trim())
    .filter(Boolean)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white px-11 pt-10 pb-9 font-modern text-[#1f2937] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="rounded-2xl bg-[var(--sidebar-color,#0f766e)] px-7 py-6 text-white">
        <h1 className="m-0 text-[32px] leading-none font-bold text-[var(--name-color,#ffffff)]">
          {data.name || 'Your Name'}
        </h1>
        <p className="mt-2 mb-0 text-[15px] text-[#ccfbf1]">
          {data.title || 'Your Title'}
        </p>
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 text-[12px] leading-[1.5] text-white/90"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('   ·   ')}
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
        <div className="relative ml-1 border-l-2 border-[var(--accent-color,#14b8a6)] pl-5">
          {data.experience.map((job) => (
            <div className="relative mb-4 last:mb-0" key={job.id}>
              <span className="absolute top-1.5 -left-[27px] h-2.5 w-2.5 rounded-full bg-[var(--accent-color,#14b8a6)]" />
              <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-[13.5px] font-bold text-[#111827]">
                  {job.role}
                </p>
                <p className="m-0 shrink-0 text-[12px] font-semibold text-[var(--accent-color,#0f766e)]">
                  {job.dates}
                </p>
              </div>
              <p className="mt-0.5 mb-1.5 text-[12.5px] text-[#4b5563]">
                {[job.company, job.location].filter(Boolean).join(' · ')}
              </p>
              <ul className="m-0 list-disc pl-[18px]">
                {job.bullets.filter(Boolean).map((bullet) => (
                  <li
                    key={bullet}
                    className="mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#374151)]"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-7">
        <section style={sectionStyle(data.colors, 'education')}>
          <h2 className={headingClass}>Education</h2>
          <div className="relative ml-1 border-l-2 border-[var(--accent-color,#14b8a6)] pl-5">
            {data.education.map((item) => (
              <div className="relative mb-3 last:mb-0" key={item.id}>
                <span className="absolute top-1.5 -left-[27px] h-2.5 w-2.5 rounded-full bg-[var(--accent-color,#14b8a6)]" />
                <p className="m-0 text-[13px] font-bold text-[#111827]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#4b5563]">
                  {item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[var(--accent-color,#0f766e)]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div>
          <section style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {data.skills.filter(Boolean).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#f0fdfa] px-2.5 py-1 text-[11.5px] text-[#115e59]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section
              className="mt-4"
              style={sectionStyle(data.colors, 'certifications')}
            >
              <h2 className={headingClass}>Certifications</h2>
              <ul className="m-0 list-disc pl-[18px]">
                {data.certifications.filter(Boolean).map((item) => (
                  <li
                    key={item}
                    className="mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#374151)]"
                  >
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
              <p className="m-0 text-[12.5px] text-[var(--text-color,#374151)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  )
}
