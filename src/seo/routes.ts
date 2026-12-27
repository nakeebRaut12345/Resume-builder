import {
  BIODATA_HOME_PATH,
  biodataTemplateIds,
  HOME_PATH,
  resumeTemplateIds,
} from '../config/site'
import type { BiodataTemplateId, TemplateId } from '../types'

export type AppRoute =
  | { view: 'home'; category: 'resume' | 'biodata'; path: string }
  | { view: 'resume'; template: TemplateId; path: string }
  | { view: 'biodata'; template: BiodataTemplateId; path: string }

const resumeIds = new Set<string>(resumeTemplateIds)
const biodataIds = new Set<string>(biodataTemplateIds)

function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function parseAppPath(pathname: string): AppRoute {
  const path = normalizePath(pathname)

  if (path === HOME_PATH || path === '/resume') {
    return { view: 'home', category: 'resume', path: HOME_PATH }
  }

  if (path === BIODATA_HOME_PATH || path === '/biodata') {
    return { view: 'home', category: 'biodata', path: BIODATA_HOME_PATH }
  }

  const resumeMatch = path.match(/^\/resume\/([^/]+)$/)
  if (resumeMatch && resumeIds.has(resumeMatch[1])) {
    return {
      view: 'resume',
      template: resumeMatch[1] as TemplateId,
      path,
    }
  }

  const biodataMatch = path.match(/^\/biodata\/([^/]+)$/)
  if (biodataMatch && biodataIds.has(biodataMatch[1])) {
    return {
      view: 'biodata',
      template: biodataMatch[1] as BiodataTemplateId,
      path,
    }
  }

  return { view: 'home', category: 'resume', path: HOME_PATH }
}

export function homePathFor(category: 'resume' | 'biodata') {
  return category === 'biodata' ? BIODATA_HOME_PATH : HOME_PATH
}
