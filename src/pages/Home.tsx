import { useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Lightbox } from '../components/Lightbox'
import { Orb, Reveal, SectionHead, Sparkles, Win, fileName } from '../components/ui'
import { motion } from '../content/motion.data'
import { notes } from '../content/notes'
import { posters } from '../content/posters.data'
import { projects } from '../content/projects.data'
import { about, experience, facts, hero, posterSeries, principles, profile, skills } from '../content/site'
import type { Project } from '../content/types'
import { projectText, useLang } from '../i18n/lang'
import { NoteCard } from './Notes'

/** The brain-map palette: each section of the site owns one color. */
export const TINT = {
  about: '#7fd1ff',
  work: '#c49bff',
  experience: '#ff8fc7',
  graphic: '#ffd84d',
  motion: '#7ee8ad',
  contact: '#ffb38a',
}
const CARD_TINTS = ['#c49bff', '#7fd1ff', '#ff8fc7', '#7ee8ad', '#ffd84d', '#ffb38a']
export const tintFor = (p: Project) => CARD_TINTS[projects.indexOf(p) % CARD_TINTS.length]

function Hero() {
  const { t, tr, lang } = useLang()
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="status">
          <i className="live" aria-hidden="true" />
          {tr(hero.status)}
        </span>
        <h1 id="hero-title" className="chrome">
          {profile.name}
          <Sparkles />
        </h1>
        <p className="kicker">{tr(hero.kicker)}</p>
        <p className="intro">{tr(hero.intro)}</p>
        <div className="cta">
          <Link className="pill pill-lg" to="/list#work">
            {t.seeWork} ↓
          </Link>
          <a className="pill pill-lg ghost" href={profile.cv[lang]} target="_blank" rel="noreferrer">
            {t.cvLong}
          </a>
        </div>
      </div>
      {/* Slot for the 3D head later: keep this element, swap its contents. */}
      <div className="hero-visual">
        <Win file="akbope.jpg" className="portrait-win">
          <img src={profile.portrait} alt={profile.fullName} width={960} height={1280} />
        </Win>
        <span className="sticker s1">Figma ✦</span>
        <span className="sticker s2">React</span>
        <span className="sticker s3">ҚАЗ · РУС · ENG</span>
        <span className="sticker s4">PostgreSQL</span>
      </div>
    </section>
  )
}

function Facts() {
  const { tr } = useLang()
  return (
    <section className="wrap facts" aria-label="Quick facts">
      {facts.map((f, i) => (
        <Reveal key={i} className="fact" delay={i * 60}>
          <span className="fact-label">
            <Orb tint={f.tint} size={12} /> {tr(f.label)}
          </span>
          <b>{tr(f.value)}</b>
        </Reveal>
      ))}
    </section>
  )
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const { t, lang } = useLang()
  const x = projectText(p, lang)
  const tint = tintFor(p)
  return (
    <Reveal as="article" className="card-wrap" delay={(i % 2) * 80}>
      <Link to={`/work/${p.slug}`} className="card-link" aria-label={`${p.name}: ${t.readCase}`}>
        <Win file={fileName(p.name)} tint={tint} className="pcard">
          <div className="pcard-img">
            <img src={p.preview} alt={x.alt} loading="lazy" />
          </div>
          <div className="pcard-txt">
            <div className="chips">
              <span className={`chip kind-${p.kind}`}>
                <Orb tint={tint} size={10} />
                {t.kind[p.kind]}
              </span>
              <span className="chip plain">{x.category}</span>
            </div>
            <h3>{p.name}</h3>
            <p>{x.description}</p>
            <div className="pcard-foot">
              <span className="muted">{x.role}</span>
              <span className="go">{t.readCase} →</span>
            </div>
          </div>
        </Win>
      </Link>
    </Reveal>
  )
}

function Work() {
  const { t, lang } = useLang()
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <section className="wrap section" aria-labelledby="work">
      <SectionHead num="01" id="work" title={t.selectedWork} lead={t.selectedWorkLead} tint={TINT.work} />
      <div className="grid-cards">
        {featured.map((p, i) => (
          <ProjectCard key={p.slug} p={p} i={i} />
        ))}
      </div>
      <Reveal className="more">
        <h3 className="more-title">{t.moreWork}</h3>
        <ul className="rows">
          {rest.map((p) => {
            const x = projectText(p, lang)
            return (
              <li key={p.slug}>
                <Link to={`/work/${p.slug}`} className="row">
                  <Orb tint={tintFor(p)} size={12} />
                  <b>{p.name}</b>
                  <span className="row-desc">{x.category}</span>
                  <span className="row-kind">{t.kind[p.kind]}</span>
                  <span className="row-go" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}

function Graphic() {
  const { t, tr } = useLang()
  const [series, setSeries] = useState('all')
  const [open, setOpen] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const list = useMemo(() => (series === 'all' ? posters : posters.filter((p) => p.series === series)), [series])
  const shown = all ? list : list.slice(0, 12)
  return (
    <section className="wrap section" aria-labelledby="graphic">
      <SectionHead num="02" id="graphic" title={t.graphic} lead={t.graphicLead} tint={TINT.graphic} />
      <div className="filters" role="group" aria-label={t.graphic}>
        {Object.entries(posterSeries).map(([k, label]) => (
          <button key={k} aria-pressed={series === k} onClick={() => setSeries(k)}>
            {tr(label)}
            <small>{k === 'all' ? posters.length : posters.filter((p) => p.series === k).length}</small>
          </button>
        ))}
      </div>
      <ul className="masonry">
        {shown.map((p, i) => (
          <li key={p.id}>
            <button className="poster" onClick={() => setOpen(i)}>
              <img src={p.src} alt={p.title} loading="lazy" />
              <span className="poster-cap">{p.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {shown.length < list.length && (
        <div className="center">
          <button className="pill pill-lg" onClick={() => setAll(true)}>
            {t.showAll} ({list.length})
          </button>
        </div>
      )}
      <Lightbox items={list} index={open} onIndex={setOpen} />
    </section>
  )
}

function Motion() {
  const { t, tr } = useLang()
  return (
    <section className="wrap section" aria-labelledby="motion">
      <SectionHead num="03" id="motion" title={t.motion} lead={t.motionLead} tint={TINT.motion} />
      <div className="motion-grid">
        {motion.map((m, i) => (
          <Reveal key={m.id} delay={i * 50}>
            <Win file={m.video ? m.video.split('/').pop()! : `${m.id}.html`} tint={TINT.motion} className="motion-win">
              {m.video ? (
                <video src={m.video} poster={m.poster} muted loop playsInline controls preload="none" />
              ) : (
                <a href={m.live} target="_blank" rel="noreferrer">
                  <img src={m.poster} alt={m.title} loading="lazy" />
                </a>
              )}
              <div className="motion-text">
                <h3>{m.title}</h3>
                <p>{tr(m.caption)}</p>
                {m.live && (
                  <a className="link" href={m.live} target="_blank" rel="noreferrer">
                    {t.live} ↗
                  </a>
                )}
              </div>
            </Win>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function About() {
  const { t, tr } = useLang()
  return (
    <section className="wrap section" aria-labelledby="about">
      <SectionHead num="04" id="about" title={t.about} tint={TINT.about} />
      <div className="about">
        <Reveal className="about-text">
          <h3 className="about-title">{tr(about.title)}</h3>
          {about.paragraphs.map((p, i) => (
            <p key={i}>{tr(p)}</p>
          ))}
          <p className="motto">“{tr(about.motto)}”</p>
        </Reveal>
        <Reveal className="exp" delay={80}>
          <h3 className="mini">{t.experience}</h3>
          <ol>
            {experience.map((e, i) => (
              <li key={i}>
                <em>{e.when === 'now' ? t.now : e.when}</em>
                <b>{tr(e.title)}</b>
                <span>{tr(e.where)}</span>
                {e.note && <small>{tr(e.note)}</small>}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <h3 className="mini spaced">{t.howIWork}</h3>
      <div className="principles">
        {principles.map((p, i) => (
          <Reveal key={i} className="principle" delay={i * 70}>
            <div style={{ '--tint': p.tint } as CSSProperties}>
              <span className="p-num">0{i + 1}</span>
              <h4>{tr(p.title)}</h4>
              <p>{tr(p.body)}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="mini spaced">{t.skills}</h3>
      <div className="skills">
        {skills.map((s, i) => (
          <Reveal key={i} className="skill-col" delay={i * 70}>
            <h4>{tr(s.title)}</h4>
            <div className="tags">
              {s.items.map((it) => (
                <span key={it}>{it}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LatestNotes() {
  const { t } = useLang()
  const latest = [...notes].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
  return (
    <section className="wrap section" aria-labelledby="notes">
      <SectionHead num="05" id="notes" title={t.notes} lead={t.notesLead} tint={TINT.experience} />
      <div className="notes-grid">
        {latest.map((n, i) => (
          <Reveal key={n.slug} delay={i * 70}>
            <NoteCard n={n} />
          </Reveal>
        ))}
      </div>
      <Link to="/notes" className="pill">
        {t.allNotes} →
      </Link>
    </section>
  )
}

export function Contact() {
  const { t, lang } = useLang()
  const tg = profile.links.find((l) => l.id === 'telegram')!
  return (
    <section className="wrap section" aria-labelledby="contact">
      <SectionHead num="06" id="contact" title={t.contact} tint={TINT.contact} />
      <Reveal>
        <Win file="contact.exe" tint={TINT.contact} className="contact-win">
          <div className="contact">
            <div>
              <h3 className="chrome contact-title">{t.contactTitle}</h3>
              <p>{t.contactLead}</p>
              <div className="cta">
                <a className="pill pill-lg" href={tg.href} target="_blank" rel="noreferrer">
                  {t.writeTelegram} ↗
                </a>
                <a className="pill pill-lg ghost" href={profile.cv[lang]} target="_blank" rel="noreferrer">
                  {t.cvLong}
                </a>
              </div>
            </div>
            <ul className="links">
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <em>Email</em>
                    <b>{profile.email}</b>
                  </a>
                </li>
              )}
              {profile.links.map((l) => (
                <li key={l.id}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    <em>{l.label}</em>
                    <b>{l.handle}</b>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Win>
      </Reveal>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Work />
      <Graphic />
      <Motion />
      <About />
      <LatestNotes />
      <Contact />
    </>
  )
}
