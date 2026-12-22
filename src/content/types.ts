export type Lang = 'en' | 'kk'

/** A piece of text in both languages. `kk` may be missing; English is the fallback. */
export type L = { en: string; kk?: string }

export type Screen = { src: string; alt: string; label?: string; note?: string }

export type ProjectText = {
  alt: string
  label?: string
  category: string
  typeLabel?: string
  status: string
  description: string
  role: string
  responsibility?: string
  capabilities: string[]
  overview: string
  problem: string
  audience: string
  constraints: string[]
  strategy?: string
  journey: string[]
  decisions: { title: string; body: string }[]
  alternatives?: string[]
  technical: string
  architecture?: string[]
  accessibility: string
  validation?: string
  outcome?: string
  result: string
  learned?: string
  next: string
  metrics?: string[]
  screens?: Screen[]
}

export type ProjectKind = 'commercial' | 'product' | 'concept'

export type Project = {
  slug: string
  name: string
  year: string
  kind: ProjectKind
  /** Shown as a big card on the home page. */
  featured: boolean
  url: string
  codeUrl?: string
  preview: string
  en: ProjectText
  kk?: Partial<ProjectText>
}

export type Poster = {
  id: string
  title: string
  series: string
  src: string
  en: string
  kk?: string
}

export type Note = {
  slug: string
  /** ISO date, e.g. 2026-12-20 */
  date: string
  tag: L
  title: L
  body: L
  link?: { href: string; label: L }
}
