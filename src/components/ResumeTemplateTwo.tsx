import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateTwoProps = {
  data: ResumeData
  sheetId?: string
}

function splitDates(dates: string) {
  const parts = dates.split(/\s+-\s+/)
  if (parts.length === 2) {
    return { start: parts[0], end: parts[1] }
  }
  return { start: dates, end: '' }
}

function companyLine(company: string, location: string) {
  return [company, location].filter(Boolean).join(', ')
}

function schoolLine(school: string, location: string) {
  return [school, location].filter(Boolean).join(' - ')
}

export function ResumeTemplateTwo({
  data,
  sheetId = 'resume-sheet',
}: ResumeTemplateTwoProps) {
  const initials = data.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  return (
    <article
      className="grid h-[1123px] w-[794px] grid-cols-[248px_1fr] overflow-hidden bg-white font-modern text-[#3a3a3a] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <aside className="bg-[var(--sidebar-color,#0a5a08)] px-[22px] pt-7 pb-8 text-white">
        <div className="mb-[18px] flex justify-center">
          {data.photo ? (
            <img
              className="h-[118px] w-[118px] rounded-full bg-[#d9d9d9] object-cover"
              src={data.photo}
              alt={data.name}
            />
          ) : (
            <div className="flex h-[118px] w-[118px] items-center justify-center rounded-full bg-[#e8f3e8] text-[32px] font-bold text-[var(--sidebar-color,#0a5a08)]">
              {initials || 'YN'}
            </div>
          )}
        </div>

        <h1 className="mt-0 mb-7 text-[34px] leading-[1.1] font-bold text-[var(--name-color,#fff)]">
          {data.name || 'Your Name'}
        </h1>

        <section style={sectionStyle(data.colors, 'contact')}>
          <h2 className="mt-0 mb-3 border-b border-white/35 pb-2 text-xl font-bold text-[var(--section-color,#fff)]">
            Contact
          </h2>
          {data.location ? (
            <div className="mb-3">
              <p className="m-0 text-[13px] leading-[1.4] font-bold">Address</p>
              <p className="m-0 text-[13px] leading-[1.4]">{data.location}</p>
            </div>
          ) : null}
          {data.phone ? (
            <div className="mb-3">
              <p className="m-0 text-[13px] leading-[1.4] font-bold">Phone</p>
              <p className="m-0 text-[13px] leading-[1.4]">{data.phone}</p>
            </div>
          ) : null}
          {data.email ? (
            <div className="mb-3">
              <p className="m-0 text-[13px] leading-[1.4] font-bold">E-mail</p>
              <p className="m-0 text-[13px] leading-[1.4]">{data.email}</p>
            </div>
          ) : null}
        </section>

        <section className="mt-[26px]" style={sectionStyle(data.colors, 'skills')}>
          <h2 className="mt-0 mb-3 border-b border-white/35 pb-2 text-xl font-bold text-[var(--section-color,#fff)]">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.filter(Boolean).map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--section-color,rgba(255,255,255,0.7))] px-2.5 py-[5px] text-xs leading-[1.3] text-[var(--section-color,#fff)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-[26px]" style={sectionStyle(data.colors, 'languages')}>
          <h2 className="mt-0 mb-3 border-b border-white/35 pb-2 text-xl font-bold text-[var(--section-color,#fff)]">
            Languages
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.languages.filter(Boolean).map((language) => (
              <span
                key={language}
                className="rounded-full border border-[var(--section-color,rgba(255,255,255,0.7))] px-2.5 py-[5px] text-xs leading-[1.3] text-[var(--section-color,#fff)]"
              >
                {language}
              </span>
            ))}
          </div>
        </section>
      </aside>

      <div className="px-[34px] pt-9 pb-7">
        <section style={sectionStyle(data.colors, 'summary')}>
          <h2 className="mt-0 mb-3 border-b border-[#d7d7d7] pb-2 text-xl font-bold text-[var(--section-color,#1d5a1a)]">
            Profile Summary
          </h2>
          <p className="m-0 text-sm leading-[1.55] text-[var(--text-color,#4a4a4a)]">
            {data.summary}
          </p>
        </section>

        <section className="mt-[22px]" style={sectionStyle(data.colors, 'experience')}>
          <h2 className="mt-0 mb-3 border-b border-[#d7d7d7] pb-2 text-xl font-bold text-[var(--section-color,#1d5a1a)]">
            Work History
          </h2>
          {data.experience.map((job) => {
            const dates = splitDates(job.dates)
            return (
              <div className="mb-[18px] grid grid-cols-[78px_1fr] gap-3" key={job.id}>
                <div>
                  <p className="m-0 text-[13px] leading-[1.35] text-[#6a6a6a]">
                    {dates.start}
                  </p>
                  {dates.end ? (
                    <p className="m-0 text-[13px] leading-[1.35] text-[#6a6a6a]">
                      {dates.end}
                    </p>
                  ) : null}
                </div>
                <div>
                  <p className="mt-0 mb-[3px] text-base font-bold text-[#2f2f2f]">
                    {job.role}
                  </p>
                  <p className="mt-0 mb-1.5 text-[13px] text-[#6a6a6a] italic">
                    {companyLine(job.company, job.location)}
                  </p>
                  <ul className="m-0 list-disc pl-[18px]">
                    {job.bullets.filter(Boolean).map((bullet) => (
                      <li
                        key={bullet}
                        className="mb-[3px] text-[13px] leading-[1.45] text-[var(--text-color,#444)]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </section>

        {data.certifications.filter(Boolean).length > 0 ? (
          <section className="mt-[22px]" style={sectionStyle(data.colors, 'certifications')}>
            <h2 className="mt-0 mb-3 border-b border-[#d7d7d7] pb-2 text-xl font-bold text-[var(--section-color,#1d5a1a)]">
              Certifications
            </h2>
            <ul className="m-0 list-disc pl-[18px]">
              {data.certifications.filter(Boolean).map((item) => (
                <li
                  key={item}
                  className="mb-[3px] text-[13px] leading-[1.45] text-[var(--text-color,#444)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-[22px]" style={sectionStyle(data.colors, 'education')}>
          <h2 className="mt-0 mb-3 border-b border-[#d7d7d7] pb-2 text-xl font-bold text-[var(--section-color,#1d5a1a)]">
            Education
          </h2>
          {data.education.map((item) => (
            <div className="mb-[18px] grid grid-cols-[78px_1fr] gap-3" key={item.id}>
              <div>
                <p className="m-0 text-[13px] leading-[1.35] text-[#6a6a6a]">
                  {item.years}
                </p>
              </div>
              <div>
                <p className="mt-0 mb-[3px] text-base font-bold text-[#2f2f2f]">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0 mb-1.5 text-[13px] text-[#6a6a6a] italic">
                  {schoolLine(item.school, item.location)}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </article>
  )
}
