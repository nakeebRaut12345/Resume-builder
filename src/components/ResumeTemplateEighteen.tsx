import type { ResumeData } from '../types'
import { resumeContacts, visibleProjects } from '../utils/resumeHelpers'
import { resumeThemeStyle, sectionStyle } from '../utils/resumeStyle'

type Props = { data: ResumeData; sheetId?: string }

const headingClass =
  'mb-2 text-[12px] font-bold tracking-[0.14em] text-[var(--section-color,#166534)] uppercase'
const bulletClass =
  'mb-1 text-[12.5px] leading-[1.45] text-[var(--text-color,#365314)]'

export function ResumeTemplateEighteen({ data, sheetId = 'resume-sheet' }: Props) {
  const contacts = resumeContacts(data)
  const projects = visibleProjects(data)
  const hasCertifications = data.certifications.filter(Boolean).length > 0
  const hasLanguages = data.languages.filter(Boolean).length > 0
  const sectionOrder = [
    'summary',
    'experience',
    projects.length > 0 ? 'projects' : null,
    'education',
    'skills',
    hasCertifications ? 'certifications' : null,
    hasLanguages ? 'languages' : null,
  ].filter((item): item is string => Boolean(item))
  const sectionLabel = (id: string) =>
    String(sectionOrder.indexOf(id) + 1).padStart(2, '0')

  return (
    <article
      className="flex h-[1123px] w-[794px] overflow-hidden bg-white font-minimal text-[#14532d] shadow-[0_18px_40px_rgba(31,36,48,0.16)]"
      id={sheetId}
      style={resumeThemeStyle(data.colors)}
    >
      <div className="flex w-[72px] shrink-0 flex-col items-center bg-[var(--sidebar-color,#14532d)] py-8 text-white">
        <span className="text-[11px] font-bold tracking-[0.18em] [writing-mode:vertical-rl] rotate-180">
          {data.title || 'Your Title'}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-9 pt-9 pb-8">
        <header>
          <h1 className="m-0 text-[34px] leading-none font-bold tracking-[-0.03em] text-[var(--name-color,#14532d)]">
            {data.name || 'Your Name'}
          </h1>
          {contacts.length > 0 ? (
            <p
              className="mt-3 mb-0 text-[12px] leading-[1.5] text-[var(--text-color,#3f6212)]"
              style={sectionStyle(data.colors, 'contact')}
            >
              {contacts.join('  ·  ')}
            </p>
          ) : null}
        </header>

        <section className="mt-5" style={sectionStyle(data.colors, 'summary')}>
          <h2 className={headingClass}>{sectionLabel('summary')}  Profile Summary</h2>
          <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#365314)]">
            {data.summary}
          </p>
        </section>

        <section className="mt-5" style={sectionStyle(data.colors, 'experience')}>
          <h2 className={headingClass}>{sectionLabel('experience')}  Work Experience</h2>
          {data.experience.map((job) => (
            <div className="mt-3 first:mt-0" key={job.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-[13.5px] font-bold">{job.role}</p>
                <p className="m-0 shrink-0 text-[12px] text-[#4d7c0f]">{job.dates}</p>
              </div>
              <p className="mt-0.5 mb-1 text-[12.5px] text-[#3f6212]">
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
            <h2 className={headingClass}>{sectionLabel('projects')}  Projects</h2>
            {projects.map((project) => (
              <div className="mt-2.5 first:mt-0" key={project.id}>
                <p className="m-0 text-[13px] font-bold">{project.name}</p>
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

        <div className="mt-5 grid grid-cols-2 gap-7">
          <section style={sectionStyle(data.colors, 'education')}>
            <h2 className={headingClass}>{sectionLabel('education')}  Education</h2>
            {data.education.map((item) => (
              <div className="mt-2.5 first:mt-0" key={item.id}>
                <p className="m-0 text-[13px] font-bold">
                  {item.details.filter(Boolean)[0] || item.school}
                </p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#3f6212]">{item.school}</p>
                <p className="mt-0.5 mb-0 text-[12px] text-[#4d7c0f]">
                  {[item.years, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>
            ))}
          </section>
          <div>
            <section style={sectionStyle(data.colors, 'skills')}>
              <h2 className={headingClass}>{sectionLabel('skills')}  Skills</h2>
              <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#365314)]">
                {data.skills.filter(Boolean).join(' · ')}
              </p>
            </section>
            {hasCertifications ? (
              <section className="mt-4" style={sectionStyle(data.colors, 'certifications')}>
                <h2 className={headingClass}>{sectionLabel('certifications')}  Certifications</h2>
                <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-color,#365314)]">
                  {data.certifications.filter(Boolean).join(' · ')}
                </p>
              </section>
            ) : null}
            {hasLanguages ? (
              <section className="mt-4" style={sectionStyle(data.colors, 'languages')}>
                <h2 className={headingClass}>{sectionLabel('languages')}  Languages</h2>
                <p className="m-0 text-[12.5px] text-[var(--text-color,#365314)]">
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
