import type { ResumeData } from '../types'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type ResumeTemplateProps = {
  data: ResumeData
  sheetId?: string
}

const headingClass =
  'mb-3 border-b border-[var(--section-color,#d8d8d8)] pb-[7px] text-sm font-bold tracking-[0.22em] text-[var(--section-color,#3a3a3a)] uppercase'
const bulletClass =
  "relative mb-[5px] pl-[13px] text-[12.5px] leading-[1.5] text-[var(--text-color,#444)] before:absolute before:left-0 before:text-[#555] before:content-['•']"

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3">
      <path
        fill="currentColor"
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3">
      <path
        fill="currentColor"
        d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 9h-3.2a15.4 15.4 0 0 0-1.3-5 8 8 0 0 1 4.5 5zM12 4c.9 1.2 1.7 3.1 2.1 5H9.9C10.3 7.1 11.1 5.2 12 4zM4.1 13h3.2c.2 1.8.7 3.5 1.3 5a8 8 0 0 1-4.5-5zm3.2-2H4.1a8 8 0 0 1 4.5-5c-.6 1.5-1.1 3.2-1.3 5zM12 20c-.9-1.2-1.7-3.1-2.1-5h4.2c-.4 1.9-1.2 3.8-2.1 5zm2.5-7h-5c.1-1.1.3-2.1.6-3h3.8c.3.9.5 1.9.6 3zm.9 5c.6-1.5 1.1-3.2 1.3-5h3.2a8 8 0 0 1-4.5 5z"
      />
    </svg>
  )
}

export function ResumeTemplate({ data, sheetId = 'resume-sheet' }: ResumeTemplateProps) {
  const contacts = [
    { icon: <PhoneIcon />, value: data.phone },
    { icon: <MailIcon />, value: data.email },
    { icon: <PinIcon />, value: data.location },
    { icon: <GlobeIcon />, value: data.website },
  ].filter((item) => item.value.trim())

  return (
    <article
      className="box-border h-[1123px] w-[794px] overflow-hidden bg-white px-14 pt-[54px] pb-10 font-sans text-[#2c2c2c] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <header className="text-center">
        <h1 className="m-0 font-serif text-[50px] leading-none font-semibold tracking-[0.26em] text-[var(--name-color,#2a2a2a)] uppercase">
          {data.name || 'Your Name'}
        </h1>
        <div className="mx-auto mt-3 mb-2.5 h-px w-[168px] bg-[var(--accent-color,#8a8a8a)]" />
        <p className="m-0 text-[13px] tracking-[0.34em] text-[#6d6d6d] uppercase">
          {data.title || 'Your Title'}
        </p>
      </header>

      <div className="mt-6 mb-[22px] h-px bg-[#cfcfcf]" />

      <div className="grid min-h-[860px] grid-cols-[236px_1fr]">
        <aside className="border-r border-[#d5d5d5] pr-6">
          <section style={sectionStyle(data.colors, 'contact')}>
            <h2 className={headingClass}>Contact</h2>
            <ul className="m-0 list-none p-0">
              {contacts.map((item) => (
                <li
                  key={item.value}
                  className="mb-2 flex items-start gap-2 text-xs leading-[1.4] text-[var(--text-color,#444)]"
                >
                  <span className="mt-px inline-flex h-3 w-3 shrink-0 text-[var(--accent-color,#555)]">
                    {item.icon}
                  </span>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-[26px]" style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>Education</h2>
            {data.education.map((item) => (
              <div className="mt-4 first:mt-0" key={item.id}>
                <p className="m-0 text-xs tracking-[0.04em] text-[#555]">{item.years}</p>
                <p className="mt-[3px] mb-[5px] text-[13px] font-bold tracking-[0.08em] text-[#2f2f2f] uppercase">
                  {item.school}
                </p>
                <ul className="m-0 list-none p-0">
                  {item.details.filter(Boolean).map((detail) => (
                    <li key={detail} className={bulletClass}>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-[26px]" style={sectionStyle(data.colors, 'skills')}>
            <h2 className={headingClass}>Skills</h2>
            <ul className="m-0 list-none p-0">
              {data.skills.filter(Boolean).map((skill) => (
                <li key={skill} className={bulletClass}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-[26px]" style={sectionStyle(data.colors, 'languages')}>
            <h2 className={headingClass}>Languages</h2>
            <ul className="m-0 list-none p-0">
              {data.languages.filter(Boolean).map((language) => (
                <li key={language} className={bulletClass}>
                  {language}
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <div className="pl-7">
          <section style={sectionStyle(data.colors, 'summary')}>
            <h2 className={headingClass}>Profile Summary</h2>
            <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--text-color,#444)]">
              {data.summary}
            </p>
          </section>

          <section className="mt-[26px]" style={sectionStyle(data.colors, 'experience')}>
            <h2 className={headingClass}>Work Experience</h2>
            {data.experience.map((job) => (
              <div className="mt-5 first:mt-0" key={job.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="mt-[3px] mb-[5px] text-[13px] font-bold tracking-[0.08em] text-[#2f2f2f] uppercase">
                    {job.company}
                  </p>
                  <p className="m-0 text-xs tracking-[0.04em] text-[#555]">{job.dates}</p>
                </div>
                <p className="mt-0 mb-2 text-[13px] text-[#3d3d3d]">{job.role}</p>
                <ul className="mt-0.5 mb-0 list-none p-0">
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
      </div>
    </article>
  )
}
