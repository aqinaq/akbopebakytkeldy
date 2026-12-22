import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Orb, Win, fileName } from '../components/ui'
import { projects } from '../content/projects.data'
import { projectText, useLang } from '../i18n/lang'
import { tintFor } from './Home'

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="cs-block" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      <div className="cs-content">{children}</div>
    </section>
  )
}

export function CaseStudy() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const p = projects.find((x) => x.slug === slug)

  useEffect(() => {
    if (p) document.title = `${p.name} — Akbope`
    return () => {
      document.title = 'Akbope — Product designer & full-stack developer'
    }
  }, [p])

  if (!p) return <Navigate to="/404" replace />
  const x = projectText(p, lang)
  const tint = tintFor(p)
  const S = t.sections
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const nextX = projectText(next, lang)

  const toc: [string, string, boolean][] = [
    ['overview', S.overview, true],
    ['problem', S.problem, true],
    ['strategy', S.strategy, !!x.strategy],
    ['decisions', S.decisions, x.decisions?.length > 0],
    ['alternatives', S.alternatives, !!x.alternatives?.length],
    ['technical', S.technical, true],
    ['accessibility', S.accessibility, true],
    ['validation', S.validation, !!x.validation],
    ['result', S.result, true],
    ['screens', S.screens, !!x.screens?.length],
    ['learned', S.learned, !!x.learned],
  ]

  return (
    <article className="wrap cs page-top" style={{ '--tint': tint } as CSSProperties}>
      <Link to="/?open=product" className="back-link">
        {t.back}
      </Link>

      <header className="cs-head">
        <div className="chips">
          <span className="chip">
            <Orb tint={tint} size={10} />
            {t.kind[p.kind]}
          </span>
          <span className="chip plain">{x.category}</span>
        </div>
        <h1 className="chrome cs-title">{p.name}</h1>
        <p className="cs-lead">{x.description}</p>
        <div className="cta">
          <a className="pill pill-lg" href={p.url} target="_blank" rel="noreferrer">
            {t.live} ↗
          </a>
          {p.codeUrl && (
            <a className="pill pill-lg ghost" href={p.codeUrl} target="_blank" rel="noreferrer">
              {t.code} ↗
            </a>
          )}
        </div>
        {!x.translated && t.englishOnly && <p className="notice">{t.englishOnly}</p>}
      </header>

      <dl className="cs-meta">
        <div>
          <dt>{t.role}</dt>
          <dd>{x.role}</dd>
        </div>
        <div>
          <dt>{t.year}</dt>
          <dd>{p.year}</dd>
        </div>
        <div>
          <dt>{t.type}</dt>
          <dd>{x.status}</dd>
        </div>
        <div>
          <dt>{t.stack}</dt>
          <dd>{x.capabilities.slice(0, 5).join(' · ')}</dd>
        </div>
      </dl>

      <Win file={fileName(p.name)} tint={tint} className="cs-hero">
        <img src={p.preview} alt={x.alt} />
      </Win>

      <aside className="tldr" aria-label={t.tldr}>
        <span className="tldr-tag">✦ {t.tldr}</span>
        <div>
          <h3>{t.problem}</h3>
          <p>{x.problem}</p>
        </div>
        <div>
          <h3>{t.whatIDid}</h3>
          <p>{x.responsibility ?? x.role}</p>
        </div>
        <div>
          <h3>{t.result}</h3>
          <p>{x.outcome ?? x.result}</p>
        </div>
      </aside>

      {x.metrics && x.metrics.length > 0 && (
        <ul className="metrics">
          {x.metrics.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      <div className="cs-layout">
        <nav className="toc" aria-label={t.onThisPage}>
          <span>{t.onThisPage}</span>
          {toc
            .filter(([, , show]) => show)
            .map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
        </nav>

        <div className="cs-body">
          <Block id="overview" title={S.overview}>
            <p className="big">{x.overview}</p>
          </Block>

          <Block id="problem" title={S.problem}>
            <p>{x.problem}</p>
            <h3>{S.audience}</h3>
            <p>{x.audience}</p>
            <h3>{S.constraints}</h3>
            <ul className="bullets">
              {x.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Block>

          {x.strategy && (
            <Block id="strategy" title={S.strategy}>
              <p>{x.strategy}</p>
              {x.journey?.length > 0 && (
                <ol className="journey">
                  {x.journey.map((j, i) => (
                    <li key={j + i}>
                      <span>{i + 1}</span>
                      {j}
                    </li>
                  ))}
                </ol>
              )}
            </Block>
          )}

          {x.decisions?.length > 0 && (
            <Block id="decisions" title={S.decisions}>
              <div className="decisions">
                {x.decisions.map((d) => (
                  <div key={d.title} className="decision">
                    <h3>{d.title}</h3>
                    <p>{d.body}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {x.alternatives && x.alternatives.length > 0 && (
            <Block id="alternatives" title={S.alternatives}>
              <ul className="bullets cross">
                {x.alternatives.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Block>
          )}

          <Block id="technical" title={S.technical}>
            <p>{x.technical}</p>
            {x.architecture && x.architecture.length > 0 && (
              <ol className="arch" aria-label="Architecture">
                {x.architecture.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ol>
            )}
            <div className="tags">
              {x.capabilities.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </Block>

          <Block id="accessibility" title={S.accessibility}>
            <p>{x.accessibility}</p>
          </Block>

          {x.validation && (
            <Block id="validation" title={S.validation}>
              <p>{x.validation}</p>
            </Block>
          )}

          <Block id="result" title={S.result}>
            {x.outcome && <p className="big">{x.outcome}</p>}
            <p>{x.result}</p>
          </Block>

          {x.screens && x.screens.length > 0 && (
            <Block id="screens" title={S.screens}>
              <div className="screens">
                {x.screens.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={s.alt} loading="lazy" />
                    {(s.label || s.note) && (
                      <figcaption>
                        {s.label && <b>{s.label}</b>}
                        {s.note && <span>{s.note}</span>}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </Block>
          )}

          {x.learned && (
            <Block id="learned" title={S.learned}>
              <blockquote>{x.learned}</blockquote>
              <h3>{S.next}</h3>
              <p>{x.next}</p>
            </Block>
          )}
        </div>
      </div>

      <Link to={`/work/${next.slug}`} className="next-card" style={{ '--tint': tintFor(next) } as CSSProperties}>
        <span className="muted">{t.nextProject}</span>
        <b className="chrome">{next.name} →</b>
        <span>{nextX.description}</span>
      </Link>
    </article>
  )
}
