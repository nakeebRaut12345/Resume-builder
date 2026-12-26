import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateFiveProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-2.5 border-b border-[var(--accent-color,#b8956a)] pb-1.5 font-sans text-[11px] font-bold tracking-[0.2em] text-[var(--section-color,#1b2a4a)] uppercase'
const bulletClass =
  "relative mb-1.5 pl-3 font-sans text-[12.5px] leading-[1.5] text-[var(--text-color,#3f3f46)] before:absolute before:left-0 before:text-[var(--accent-color,#b8956a)] before:content-['–']"

export function ResumeTemplateFive({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateFiveProps) {
  const contacts = [
    data.phone,
    data.email,
    data.location,
    data.website,
    data.social,
  ].filter((item) => item.trim())

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-[#fbfaf7] px-12 pt-11 pb-10 font-executive text-[#1b2a4a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="text-center">
        <p className="m-0 font-sans text-[11px] tracking-[0.28em] text-[var(--accent-color,#b8956a)] uppercase">
          {data.title || 'Your Title'}
        </p>
        <h1 className="mt-2 mb-0 text-[36px] leading-none font-bold text-[var(--name-color,#1b2a4a)]">
          {data.name || 'Your Name'}
        </h1>
        <div className="mx-auto mt-4 h-px w-24 bg-[var(--accent-color,#b8956a)]" />
        {contacts.length > 0 ? (
          <p
            className="mt-3 mb-0 font-sans text-[11.5px] leading-[1.6] text-[var(--text-color,#52525b)]"
            style={sectionStyle(data.colors, 'contact')}
          >
            {contacts.join('   ·   ')}
          </p>
        ) : null}
      </header>

      <section className="mt-6" style={sectionStyle(data.colors, 'summary')}>
        <h2 className={headingClass}>Profile Summary</h2>
        <p className="m-0 font-sans text-[12.5px] leading-[1.6] text-[var(--text-color,#3f3f46)]">
          {data.summary}
        </p>
      </section>

      <div className="mt-6 grid flex-1 grid-cols-[1.2fr_0.8fr] gap-8">
        <div>
          <section style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Leadership Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-4 first:mt-0" key={job.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="m-0 text-[14px] font-bold text-[#1b2a4a]">
                    {job.role}
                  </p>
                  <p className="m-0 shrink-0 font-sans text-[11.5px] text-[#71717a]">
                    {job.dates}
                  </p>
                </div>
                <p className="mt-0.5 mb-1.5 font-sans text-[12px] tracking-[0.04em] text-[var(--accent-color,#b8956a)] uppercase">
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
        </div>

        <aside>
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-3 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold text-[#1b2a4a]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 font-sans text-[12px] text-[#52525b]">
                  {item.school}
                </p>
                <p className="mt-0.5 mb-0 font-sans text-[11.5px] text-[#71717a]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-5" style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Core Skills</h2>
            <ul className="m-0 list-none p-0">
              {data.skills.filter(Boolean).map((skill) => (
                <li
                  key={skill}
                  className="mb-1.5 border-b border-[#ece7dc] pb-1.5 font-sans text-[12.5px] text-[var(--text-color,#3f3f46)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          {data.certifications.filter(Boolean).length > 0 ? (
            <section
              className="mt-5"
              style={sectionStyle(data.colors, 'certifications')}
            >
              <h2 className={headingClass}>Certifications</h2>
              <ul className="m-0 list-none p-0">
                {data.certifications.filter(Boolean).map((item) => (
                  <li
                    key={item}
                    className="mb-1.5 font-sans text-[12.5px] leading-[1.45] text-[var(--text-color,#3f3f46)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {data.languages.filter(Boolean).length > 0 ? (
            <section
              className="mt-5"
              style={sectionStyle(data.colors, 'languages')}
            >
              <h2 className={headingClass}>Languages</h2>
              <p className="m-0 font-sans text-[12.5px] leading-[1.55] text-[var(--text-color,#3f3f46)]">
                {data.languages.filter(Boolean).join(' · ')}
              </p>
            </section>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
