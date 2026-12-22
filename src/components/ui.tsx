import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** A frosted early-2000s window: three glossy dots and a file name in the title bar. */
export function Win({
  file,
  children,
  className = '',
  tint,
  onClose,
  closeLabel = 'Close',
}: {
  file: string
  children: ReactNode
  className?: string
  tint?: string
  onClose?: () => void
  closeLabel?: string
}) {
  return (
    <div className={`win ${className}`} style={tint ? ({ '--tint': tint } as CSSProperties) : undefined}>
      <div className="win-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-file">{file}</span>
        {onClose ? (
          <button className="win-x" onClick={onClose} aria-label={closeLabel}>
            ✕
          </button>
        ) : (
          <span className="win-x" aria-hidden="true" />
        )}
      </div>
      <div className="win-body">{children}</div>
    </div>
  )
}

export function Orb({ tint, size = 14 }: { tint: string; size?: number }) {
  return <i className="orb-dot" aria-hidden="true" style={{ '--tint': tint, width: size, height: size } as CSSProperties} />
}

export function Sparkles() {
  return (
    <>
      <i className="spk a" aria-hidden="true">✦</i>
      <i className="spk b" aria-hidden="true">✦</i>
      <i className="spk c" aria-hidden="true">✧</i>
    </>
  )
}

export function SectionHead({ num, title, lead, tint, id }: { num: string; title: string; lead?: string; tint: string; id?: string }) {
  return (
    <header className="sec-head" style={{ '--tint': tint } as CSSProperties}>
      <span className="sec-num">
        <Orb tint={tint} /> {num}
      </span>
      <h2 id={id}>{title}</h2>
      {lead && <p className="sec-lead">{lead}</p>}
    </header>
  )
}

/** Fades children in when they scroll into view. Respects reduced motion via CSS. */
export function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'li' | 'article'; delay?: number }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    // @ts-expect-error: polymorphic ref is fine for these intrinsic tags
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

export function fileName(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '.exe'
}
