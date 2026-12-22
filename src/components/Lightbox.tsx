import { useEffect, useRef } from 'react'
import type { Poster } from '../content/types'
import { useLang } from '../i18n/lang'
import { Win } from './ui'

export function Lightbox({ items, index, onIndex }: { items: Poster[]; index: number | null; onIndex: (i: number | null) => void }) {
  const { t, lang } = useLang()
  const closeRef = useRef<HTMLDivElement>(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.querySelector<HTMLButtonElement>('.win-x')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onIndex(null)
      if (e.key === 'ArrowRight') onIndex(((index ?? 0) + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex(((index ?? 0) - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [open, index, items.length, onIndex])

  if (!item || index === null) return null
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={item.title} onClick={() => onIndex(null)}>
      <div className="lb-inner" ref={closeRef} onClick={(e) => e.stopPropagation()}>
        <Win file={`${item.src.split('/').pop()}`} onClose={() => onIndex(null)} closeLabel={t.close} tint="#ffd84d">
          <div className="lb-body">
            <div className="lb-img">
              <img src={item.src} alt={item.title} />
            </div>
            <div className="lb-txt">
              <span className="lb-count">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{lang === 'kk' && item.kk ? item.kk : item.en}</p>
              <div className="lb-nav">
                <button className="round" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label={t.prev}>
                  ←
                </button>
                <button className="round" onClick={() => onIndex((index + 1) % items.length)} aria-label={t.next}>
                  →
                </button>
              </div>
            </div>
          </div>
        </Win>
      </div>
    </div>
  )
}
