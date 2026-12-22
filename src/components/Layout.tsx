import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../content/site'
import { useLang } from '../i18n/lang'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.lang}>
      <button aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">
        EN
      </button>
      <button aria-pressed={lang === 'kk'} onClick={() => setLang('kk')} lang="kk">
        ҚАЗ
      </button>
    </div>
  )
}

function Header() {
  const { t, tr, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const onHome = pathname === '/'
  const items: [string, string][] = onHome
    ? [
        ['/list', t.simple],
        ['/notes', t.nav.notes],
        ['/list#contact', t.nav.contact],
      ]
    : [
        ['/', t.explore],
        ['/list#work', t.nav.work],
        ['/list#graphic', t.nav.graphic],
        ['/list#about', t.nav.about],
        ['/notes', t.nav.notes],
        ['/list#contact', t.nav.contact],
      ]
  return (
    <header className={`top ${onHome ? "on-mind" : ""} ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <Link
        to="/"
        className="who"
        aria-label={`${profile.name}, home`}
        // already on the 3D home (inside the brain or a hologram): fly back out to the head
        onClick={() => pathname === '/' && window.dispatchEvent(new Event('mind:home'))}
      >
        <i className="orb" aria-hidden="true" />
        <span>
          <b>akbope</b>
          <small>{tr(profile.role)}</small>
        </span>
      </Link>
      <nav aria-label="Main" id="main-nav">
        {items.map(([to, label]) =>
          to.includes('#') ? (
            <Link key={to} to={to}>
              {label}
            </Link>
          ) : (
            <NavLink key={to} to={to} end>
              {label}
            </NavLink>
          ),
        )}
      </nav>
      <div className="top-right">
        <LangSwitch />
        <a className="pill pill-sm" href={profile.cv[lang]} target="_blank" rel="noreferrer">
          {t.cv} ↓
        </a>
        <button className="burger" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
          <span className="sr">Menu</span>
          <i />
          <i />
        </button>
      </div>
    </header>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="foot">
      <div className="foot-row">
        <span>
          © 2026 {profile.fullName} · {t.footer}
        </span>
        <span className="foot-links">
          <a href={profile.archiveUrl} target="_blank" rel="noreferrer">
            {t.archive} ↗
          </a>
          <a href="#top" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: 'smooth' }))}>
            {t.backToTop}
          </a>
        </span>
      </div>
    </footer>
  )
}

export function Layout() {
  const { t } = useLang()
  const { pathname } = useLocation()
  const home = pathname === '/'
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <div className="bg" aria-hidden="true" />
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      {!home && <Footer />}
    </>
  )
}
