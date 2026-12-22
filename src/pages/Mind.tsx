import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Sparkles } from '../components/ui'
import { fields } from '../content/fields'
import { hero, profile } from '../content/site'
import { useLang } from '../i18n/lang'
import { createBrainScene, type SceneApi, type SceneState } from '../scene/brainScene'
import { Hologram } from './Hologram'

/** The loader: a glossy pastel cat that bobs, tilts its head and blinks. */
function BootCat() {
  return (
    <svg className="boot-cat" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="catBody" cx="0.34" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.16" stopColor="#fff" />
          <stop offset="0.4" stopColor="#ffc2e4" />
          <stop offset="0.72" stopColor="#a98bff" />
          <stop offset="1" stopColor="#7fc8ff" />
        </radialGradient>
        <radialGradient id="catShine" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="boot-cat-head">
        <path
          d="M13 52 C10 37 13 22 19 11 Q21.5 7 25.5 9.5 L40 23.5 Q50 21.5 60 23.5 L74.5 9.5 Q78.5 7 81 11 C87 22 90 37 87 52 C89 73 72 87 50 87 C28 87 11 73 13 52 Z"
          fill="url(#catBody)"
        />
        <path d="M23 17 L35 27 Q28 30 24 35 Z" fill="#ff9fd0" opacity="0.55" />
        <path d="M77 17 L65 27 Q72 30 76 35 Z" fill="#c9a8ff" opacity="0.5" />
        <ellipse cx="34" cy="34" rx="13" ry="8" fill="url(#catShine)" />
        <g className="boot-cat-eyes" fill="#1d1838">
          <ellipse cx="37" cy="54" rx="4.2" ry="5.4" />
          <ellipse cx="63" cy="54" rx="4.2" ry="5.4" />
          <circle cx="38.4" cy="52.2" r="1.4" fill="#fff" />
          <circle cx="64.4" cy="52.2" r="1.4" fill="#fff" />
        </g>
        <ellipse cx="26" cy="64" rx="6" ry="3.4" fill="#ff8fc7" opacity="0.45" />
        <ellipse cx="74" cy="64" rx="6" ry="3.4" fill="#ff8fc7" opacity="0.45" />
        <path d="M47.5 62 h5 l-2.5 3 z" fill="#ff7fbf" />
        <path d="M44.5 67 q2.7 2.6 5.5 0 q2.8 2.6 5.5 0" fill="none" stroke="#1d1838" strokeWidth="1.6" strokeLinecap="round" />
        <g stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
          <path d="M17 60 l-12 -2.5" />
          <path d="M17 64.5 l-12 1.5" />
          <path d="M83 60 l12 -2.5" />
          <path d="M83 64.5 l12 1.5" />
        </g>
      </g>
    </svg>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function Mind() {
  const { t, tr } = useLang()
  const nav = useNavigate()
  const [params, setParams] = useSearchParams()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dipRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([])
  const sides = useRef<boolean[]>(fields.map((f) => f.off[0] < 0)) // which side each label sits on (it follows the spin)
  const holoBeamRef = useRef<SVGPolygonElement>(null)
  const api = useRef<SceneApi | null>(null)
  const [st, setSt] = useState<SceneState>({ mode: 'person', sel: -1, hover: -1, t: 0, h: 0, headHover: false })
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const stRef = useRef(st)
  stRef.current = st

  // Lock page scroll while the 3D home is mounted.
  useEffect(() => {
    document.body.classList.add('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [])

  // Position labels, dotted lines and the hologram beam every frame (no React re-render).
  const onFrame = useCallback(() => {
    const a = api.current
    const svg = svgRef.current
    if (!a || !svg) return
    const s = a.state()
    const mobile = innerWidth < 760
    const showLabels = s.mode === 'brain' && s.t > 0.97 && s.h < 0.05
    const c = a.center()
    const k = mobile ? 0.55 : 1
    type Spot = { i: number; el: HTMLButtonElement; line: SVGPathElement; dot: SVGCircleElement; ax: number; ay: number; ex: number; ey: number; left: boolean }
    const spots: Spot[] = []
    fields.forEach((f, i) => {
      const el = labelRefs.current[i]
      const line = svg.querySelector<SVGPathElement>(`#ln${i}`)
      const dot = svg.querySelector<SVGCircleElement>(`#dt${i}`)
      const p = a.anchor(i)
      if (!el || !line || !dot || !p) return
      const [ax, ay] = p
      const lw = el.offsetWidth || 160
      // as the brain spins, a part that crosses the middle moves its label to the other side (with a little slack, so it doesn't flicker)
      if (c && Math.abs(ax - c[0]) > 24) sides.current[i] = ax < c[0]
      const left = sides.current[i]
      const dx = Math.abs(f.off[0]) * (left ? -1 : 1)
      const ex = left ? Math.max(ax + dx * k, lw + 16) : Math.min(ax + dx * k, innerWidth - lw - 16)
      spots.push({ i, el, line, dot, ax, ay, ex, ey: ay + f.off[1] * k, left })
    })
    // labels on the same side never overlap: keep them in order, at least one label-height apart, inside the screen
    const gap = mobile ? 56 : 78, top = 90, bottom = innerHeight - 90
    for (const side of [true, false]) {
      const col = spots.filter((p) => p.left === side).sort((p, q) => p.ey - q.ey)
      col.forEach((p, j) => (p.ey = Math.max(p.ey, j ? col[j - 1].ey + gap : top)))
      for (let j = col.length - 1; j >= 0; j--) col[j].ey = Math.min(col[j].ey, j < col.length - 1 ? col[j + 1].ey - gap : bottom)
    }
    for (const { i, el, line, dot, ax, ay, ex, ey, left } of spots) {
      el.classList.toggle('left', left)
      line.setAttribute('d', `M${ax} ${ay}L${ex} ${ey}`)
      dot.setAttribute('cx', String(ax))
      dot.setAttribute('cy', String(ay))
      const op = showLabels ? (s.hover === i ? 0.95 : 0.55) : 0
      line.style.opacity = String(op)
      dot.style.opacity = showLabels ? '1' : '0'
      el.style.transform = `translate(${left ? `calc(${ex - 10}px - 100%)` : `${ex + 10}px`}, ${ey - 20}px)`
    }
    // beam from the selected part to the hologram
    const beam = holoBeamRef.current
    const holo = document.getElementById('holo')
    if (beam) {
      const p = s.sel >= 0 ? a.anchor(s.sel) : null
      if (p && holo && s.h > 0.9 && !mobile) {
        const r = holo.getBoundingClientRect()
        beam.setAttribute('points', `${p[0]},${p[1]} ${r.left + 2},${r.top + 24} ${r.left + 2},${r.bottom - 24}`)
        beam.style.opacity = '1'
      } else beam.style.opacity = '0'
    }
  }, [])

  useEffect(() => {
    if (!hasWebGL()) {
      nav('/list', { replace: true })
      return
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let a: SceneApi
    try {
      a = createBrainScene(canvasRef.current!, dipRef.current!, {
        tints: fields.map((f) => f.tint),
        modelUrl: `${import.meta.env.BASE_URL}models/me.glb`,
        panelShift: innerWidth < 760 ? 0 : 0.22,
        reducedMotion: reduced,
        onChange: (s) => setSt(s),
        onProgress: (p) => setProgress(p),
        onReady: () => setReady(true),
        onFrame,
      })
    } catch {
      nav('/list', { replace: true })
      return
    }
    api.current = a
    return () => {
      a.dispose()
      api.current = null
    }
  }, [nav, onFrame])

  // Deep link: /?open=product jumps straight into that part (used by "back" from a case study).
  useEffect(() => {
    if (!ready) return
    const key = params.get('open')
    const i = fields.findIndex((f) => f.key === key)
    if (i >= 0) {
      api.current?.open(i)
      setParams({}, { replace: true })
    }
  }, [ready, params, setParams])

  // The logo in the header was clicked while we are already home: back to the head.
  useEffect(() => {
    const onHome = () => api.current?.go('person')
    addEventListener('mind:home', onHome)
    return () => removeEventListener('mind:home', onHome)
  }, [])

  // Keyboard: Esc goes back one step.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const s = stRef.current
      api.current?.go(s.mode === 'panel' ? 'brain' : 'person')
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const mode = st.mode
  const panelOpen = mode === 'panel' && st.h > 0.98 && st.sel >= 0
  const labelsOn = mode === 'brain' && st.t > 0.97 && st.h < 0.05
  const hint = mode === 'person' ? t.hintPerson : mode === 'brain' ? t.hintBrain : t.hintPanel

  return (
    <div className={`mind mode-${mode} ${labelsOn ? 'labels-on' : ''} ${panelOpen ? 'panel-open' : ''}`}>
      <canvas ref={canvasRef} className="mind-canvas" aria-label="3D portrait. Click the head to see the brain." />
      <div ref={dipRef} className="mind-dip" aria-hidden="true" />

      <svg ref={svgRef} className="mind-lines" aria-hidden="true">
        <defs>
          {fields.map((f, i) => (
            <linearGradient key={f.key} id={`bm${i}`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor={f.tint} stopOpacity=".9" />
              <stop offset="1" stopColor={f.tint} stopOpacity=".12" />
            </linearGradient>
          ))}
        </defs>
        <polygon
          ref={holoBeamRef}
          className="beam"
          fill={st.sel >= 0 ? `url(#bm${st.sel})` : 'none'}
        />
        {fields.map((_, i) => (
          <g key={i}>
            <path id={`ln${i}`} className="ln" />
            <circle id={`dt${i}`} className="dt" r="4" />
          </g>
        ))}
      </svg>

      {/* brain part labels: real buttons, so Tab + Enter work */}
      <div className="mind-labels">
        {fields.map((f, i) => (
          <button
            key={f.key}
            ref={(el) => {
              labelRefs.current[i] = el
            }}
            className={`lbl ${sides.current[i] ? 'left' : ''} ${st.hover === i ? 'hot' : ''}`}
            style={{ '--tint': f.tint } as CSSProperties}
            tabIndex={labelsOn ? 0 : -1}
            aria-hidden={!labelsOn}
            onMouseEnter={() => api.current?.setHover(i)}
            onMouseLeave={() => api.current?.setHover(-1)}
            onFocus={() => api.current?.setHover(i)}
            onBlur={() => api.current?.setHover(-1)}
            onClick={() => {
              api.current?.setHover(-1)
              api.current?.open(i)
            }}
          >
            <b>
              <i />
              {tr(f.title)}
            </b>
            <span>{tr(f.part)}</span>
          </button>
        ))}
      </div>

      {/* person mode: name + intro */}
      <div className="mind-hero" aria-hidden={mode !== 'person'}>
        <h1 className="chrome">
          {profile.name}
          <small>{profile.fullName.replace(profile.name, '').trim()}</small>
          <Sparkles />
        </h1>
        <p className="mind-tagline">{tr(hero.tagline)}</p>
      </div>

      {/* person mode: the facts, on the other side of the head */}
      <div className="mind-hero mind-side" aria-hidden={mode !== 'person'}>
        <p className="mind-status">
          <i /> {tr(hero.status)}
        </p>
        <ul className="mind-bits">
          {hero.bits.map((b, i) => (
            <li key={i}>{tr(b)}</li>
          ))}
        </ul>
      </div>

      {/* invisible-but-focusable way in for keyboard users */}
      {mode === 'person' && (
        <button className="sr-btn" onClick={() => api.current?.go('brain')}>
          {t.hintPerson}
        </button>
      )}

      <div className="mind-bottom">
        {mode !== 'person' && (
          <button className="pill" onClick={() => api.current?.go(mode === 'panel' ? 'brain' : 'person')}>
            {mode === 'panel' ? t.backBrain : t.backHead}
          </button>
        )}
        <span className="mind-hint" key={hint}>
          ✦ {hint}
        </span>
        <Link to="/list" className="pill ghost">
          {t.simple} ☰
        </Link>
      </div>

      {panelOpen && <Hologram field={fields[st.sel]} onClose={() => api.current?.go('brain')} />}

      <div className={`boot ${ready ? 'done' : ''}`} aria-live="polite">
        <BootCat />
        <span>{t.loading}</span>
        <div className="boot-bar">
          <i style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      </div>
    </div>
  )
}
