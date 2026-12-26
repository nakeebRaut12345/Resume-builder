import type { ResumeData } from '../types'

export function resumeInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function resumeContacts(data: ResumeData) {
  return [data.phone, data.email, data.location, data.website, data.social]
    .map((item) => item.trim())
    .filter(Boolean)
}

export function visibleProjects(data: ResumeData) {
  return data.projects.filter((project) => project.name.trim())
}
