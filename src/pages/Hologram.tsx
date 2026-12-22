import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Field } from '../content/fields'
import { motion } from '../content/motion.data'
import { posters } from '../content/posters.data'
import { projects } from '../content/projects.data'
import { about, experience, facts, principles, profile, skills } from '../content/site'
import { projectText, useLang } from '../i18n/lang'

/* Each field's content, shown inside the hologram. */

function About() {
  const { t, tr, lang } = useLang()
  return (
    <div className="h-about">
      <div className="h-portrait">
        <img src={profile.portrait} alt={profile.fullName} />
      </div>
      <div className="h-col">
        <h3>{tr(about.title)}</h3>
        <dl className="h-facts">
          {facts.map((f, i) => (
            <div key={i}>
              <dt>{tr(f.label)}</dt>
              <dd>{tr(f.value)}</dd>
            </div>
          ))}
        </dl>
        <div className="h-actions">
          {profile.email && (
            <a className="h-btn" href={`mailto:${profile.email}`}>
              Email ✉
            </a>
          )}
          {profile.links.map((l) => (
            <a key={l.id} className="h-btn" href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
          <a className="h-btn solid" href={profile.cv[lang]} target="_blank" rel="noreferrer">
            {t.cvLong} ↓
          </a>
        </div>
        {about.paragraphs.map((p, i) => (
          <p key={i}>{tr(p)}</p>
        ))}
        <p className="motto">“{tr(about.motto)}”</p>
      </div>
    </div>
  )
}

function Product() {
  const { t, lang } = useLang()
  const [i, setI] = useState(0)
  const p = projects[i]
  const x = projectText(p, lang)
  return (
    <div className="h-product">
      <ul className="h-list" role="tablist" aria-label={t.selectedWork}>
        {projects.map((q, k) => (
          <li key={q.slug}>
            <button role="tab" aria-selected={k === i} onClick={() => setI(k)}>
              <span>{String(k + 1).padStart(2, '0')}</span>
              {q.name}
              {q.kind === 'commercial' && <em>★</em>}
            </button>
          </li>
        ))}
      </ul>
      <div className="h-detail" key={p.slug}>
        <div className="h-shot">
          <img src={p.preview} alt={x.alt} />
        </div>
        <div className="h-chips">
          <span>{t.kind[p.kind]}</span>
          <span>{x.category}</span>
          <span>{p.year}</span>
        </div>
        <h3>{p.name}</h3>
        <p>{x.description}</p>
        <p className="h-small">
          <b>{t.role}:</b> {x.role}
        </p>
        <div className="h-actions">
          <Link className="h-btn solid" to={`/work/${p.slug}`}>
            {t.openCase} →
          </Link>
          <a className="h-btn" href={p.url} target="_blank" rel="noreferrer">
            {t.live} ↗
          </a>
          <span className="h-arrows">
            <button className="h-round" aria-label={t.prev} onClick={() => setI((i - 1 + projects.length) % projects.length)}>
              ←
            </button>
            <button className="h-round" aria-label={t.next} onClick={() => setI((i + 1) % projects.length)}>
              →
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}

function Experience() {
  const { t, tr } = useLang()
  return (
    <div className="h-exp">
      <div>
        <h4 className="h-mini">{t.experience}</h4>
        <ol className="h-timeline">
          {experience.map((e, i) => (
            <li key={i}>
              <em>{e.when === 'now' ? t.now : e.when}</em>
              <b>{tr(e.title)}</b>
              <span>{tr(e.where)}</span>
              {e.note && <small>{tr(e.note)}</small>}
            </li>
          ))}
        </ol>
        <Link className="h-btn solid" to="/work/kxtrude">
          KXTrude: {t.openCase} →
        </Link>
      </div>
      <div>
        <h4 className="h-mini">{t.howIWork}</h4>
        <ul className="h-principles">
          {principles.map((p, i) => (
            <li key={i}>
              <b>{tr(p.title)}</b>
              <span>{tr(p.body)}</span>
            </li>
          ))}
        </ul>
        <h4 className="h-mini">{t.skills}</h4>
        <div className="h-tags">
          {skills.flatMap((s) => s.items).map((it) => (
            <span key={it}>{it}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Graphic() {
  const { t, lang } = useLang()
  const [i, setI] = useState(0)
  const p = posters[i]
  return (
    <div className="h-graphic">
      <div className="h-poster" key={p.id}>
        <img src={p.src} alt={p.title} />
      </div>
      <div className="h-col">
        <span className="h-count">
          {String(i + 1).padStart(2, '0')} / {posters.length}
        </span>
        <h3>{p.title}</h3>
        <p>{lang === 'kk' && p.kk ? p.kk : p.en}</p>
        <div className="h-thumbs">
          {posters.map((q, k) => (
            <button key={q.id} aria-label={q.title} aria-current={k === i} onClick={() => setI(k)}>
              <img src={q.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="h-actions">
          <span className="h-arrows">
            <button className="h-round" aria-label={t.prev} onClick={() => setI((i - 1 + posters.length) % posters.length)}>
              ←
            </button>
            <button className="h-round" aria-label={t.next} onClick={() => setI((i + 1) % posters.length)}>
              →
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}

function Motion() {
  const { t, tr } = useLang()
  const [i, setI] = useState(0)
  const m = motion[i]
  const go = (d: number) => setI((i + d + motion.length) % motion.length)
  return (
    <div className="h-graphic h-motion">
      <div className="h-reel" key={m.id} style={{ aspectRatio: String(m.ratio) }}>
        {m.video ? (
          <video src={m.video} poster={m.poster} autoPlay muted loop playsInline controls preload="metadata" />
        ) : (
          <a href={m.live} target="_blank" rel="noreferrer">
            <img src={m.poster} alt={m.title} />
            <span className="h-play">▶ {t.live}</span>
          </a>
        )}
      </div>
      <div className="h-col">
        <span className="h-count">
          {String(i + 1).padStart(2, '0')} / {motion.length}
        </span>
        <h3>{m.title}</h3>
        <div className="h-tags">
          {m.tags.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <p>{tr(m.caption)}</p>
        <div className="h-thumbs h-thumbs-wide">
          {motion.map((q, k) => (
            <button key={q.id} aria-label={q.title} aria-current={k === i} onClick={() => setI(k)}>
              <img src={q.poster} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="h-actions">
          {m.live && (
            <a className="h-btn solid" href={m.live} target="_blank" rel="noreferrer">
              {t.live} ↗
            </a>
          )}
          <span className="h-arrows">
            <button className="h-round" aria-label={t.prev} onClick={() => go(-1)}>
              ←
            </button>
            <button className="h-round" aria-label={t.next} onClick={() => go(1)}>
              →
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}

const BODY = { about: About, product: Product, experience: Experience, graphic: Graphic, motion: Motion }

export function Hologram({ field, onClose }: { field: Field; onClose: () => void }) {
  const { t, tr } = useLang()
  const Body = BODY[field.key]
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.getElementById('holo')?.focus()
  }, [field.key])
  // The hologram hangs in 3D space, turned towards the brain; it tilts a little after the mouse.
  useEffect(() => {
    const el = stage.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1
      ty = (e.clientY / innerHeight) * 2 - 1
    }
    const tick = () => {
      raf = requestAnimationFrame(tick)
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
    }
    addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="holo-stage" ref={stage} style={{ '--tint': field.tint } as CSSProperties}>
     <div className="holo-3d">
      <div className="holo-glow" aria-hidden="true" />
      <div className="holo-slab" aria-hidden="true" />
      <section
      id="holo"
      className="holo"
      tabIndex={-1}
      role="dialog"
      aria-label={tr(field.title)}
      style={{ '--tint': field.tint } as CSSProperties}
    >
      <div className="holo-scan" aria-hidden="true" />
      <header className="holo-top">
        <span className="holo-dot" aria-hidden="true" />
        <span className="holo-file">{field.key}.holo</span>
        <span className="holo-why">{tr(field.why)}</span>
        <button className="holo-x" onClick={onClose} aria-label={t.close}>
          ✕
        </button>
      </header>
      <h2 className="holo-title">{tr(field.title)}</h2>
      <div className="holo-body">
        <Body />
      </div>
      </section>
      <div className="holo-frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
     </div>
    </div>
  )
}
