import { Link } from 'react-router-dom'
import { SectionHead } from '../components/ui'
import { notes } from '../content/notes'
import type { Note } from '../content/types'
import { useLang } from '../i18n/lang'

function formatDate(iso: string, lang: string) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString(lang === 'kk' ? 'kk-KZ' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function NoteCard({ n }: { n: Note }) {
  const { tr, lang } = useLang()
  const href = n.link?.href
  return (
    <article className="note" id={n.slug}>
      <div className="note-meta">
        <span className="chip plain">{tr(n.tag)}</span>
        <time dateTime={n.date}>{formatDate(n.date, lang)}</time>
      </div>
      <h3>{tr(n.title)}</h3>
      <p>{tr(n.body)}</p>
      {n.link &&
        href &&
        (href.startsWith('/') ? (
          <Link to={href} className="note-link">
            {tr(n.link.label)}
          </Link>
        ) : (
          <a href={href} target="_blank" rel="noreferrer" className="note-link">
            {tr(n.link.label)}
          </a>
        ))}
    </article>
  )
}

export function Notes() {
  const { t } = useLang()
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <section className="wrap section page-top" aria-labelledby="notes-title">
      <Link to="/" className="back-link">
        ← akbope
      </Link>
      <SectionHead num="✦" id="notes-title" title={t.notes} lead={t.notesLead} tint="#ff8fc7" />
      <div className="notes-list">
        {sorted.map((n) => (
          <NoteCard key={n.slug} n={n} />
        ))}
      </div>
    </section>
  )
}
