import type { ResumeData } from '../types'
import { resumeContacts, resumeInitials } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#0f766e)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#334155)]'

export function ResumeTemplateTen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const initials = resumeInitials(data.name)

  return (
    <article
      className="box-border flex h-[1123px] w-[794px] flex-col overflow-hidden bg-white font-clean text-[#134e4a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="flex items-center gap-5 bg-[var(--sidebar-color,#0f766e)] px-10 py-7 text-white">
        {data.photo ? (
          <img
            className="h-[96px] w-[96px] rounded-full object-cover"
            src={data.photo}
            alt={data.name}
          />
        ) : (
          <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-white/15 text-[26px] font-bold">
            {initials || 'YN'}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="m-0 text-[32px] leading-none font-bold text-[var(--name-color,#ffffff)]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-2 mb-0 text-[15px] text-[#ccfbf1]">{data.title || 'Your Title'}</p>
          {contacts.length > 0 ? (
            <p
              className="mt-3 mb-0 text-[12px] leading-[1.5] text-white/90"
              style={sectionStyle(data.colors, 'contact')}
            >
              {contacts.join('  ·  ')}
            </p>
          ) : null}
        </div>
      </header>

      <div className="flex flex-1 flex-col px-10 pt-6 pb-8">
        <section style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
            {data.summary}
          </p>
        </section>

        {data.certifications.filter(Boolean).length > 0 ? (
          <section className="mt-5" style={sectionStyle(data.colors, 'certifications')}>
            <h2 className={headingClass}>Licenses & Certifications</h2>
            <div className="flex flex-wrap gap-2">
              {data.certifications.filter(Boolean).map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#f0fdfa] px-3 py-1 text-[12px] text-[#115e59]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>Clinical Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3 first:mt-0" key={job.id}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="m-0 text-[13.5px] font-bold text-[#134e4a]">{job.role}</p>
                <p className="m-0 shrink-0 text-[12px] text-[#0f766e]">{job.dates}</p>
              </div>
              <p className="mt-0.5 mb-1 text-[12.5px] text-[#4b5563]">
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

        <div className="mt-5 grid grid-cols-2 gap-8">
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold text-[#134e4a]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#4b5563]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#64748b]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>
          <div>
            <section style={sectionStyle(data.colors, 'skills')}>
              <h2 className={headingClass}>Skills</h2>
              <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#334155)]">
                {data.skills.filter(Boolean).join(' · ')}
              </p>
            </section>
            {data.languages.filter(Boolean).length > 0 ? (
              <section className="mt-4" style={sectionStyle(data.colors, 'languages')}>
                <h2 className={headingClass}>Languages</h2>
                <p className="m-0 text-[12.5px] text-[var(--text-color,#334155)]">
                  {data.languages.filter(Boolean).join(' · ')}
                </p>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
