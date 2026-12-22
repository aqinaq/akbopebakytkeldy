import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LangProvider, useLang } from './i18n/lang'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { Notes } from './pages/Notes'

// The 3D home pulls in three.js (most of the code): load it only when it is shown, so /list and the case studies stay light.
const Mind = lazy(() => import('./pages/Mind').then((m) => ({ default: m.Mind })))

function NotFound() {
  const { t } = useLang()
  return (
    <section className="wrap page-top notfound">
      <p className="chrome nf-code">404</p>
      <p>{t.notFound}</p>
      <Link className="pill pill-lg" to="/">
        {t.home}
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route element={<Layout />}>
            <Route
              index
              element={
                <Suspense fallback={null}>
                  <Mind />
                </Suspense>
              }
            />
            <Route path="list" element={<Home />} />
            <Route path="work/:slug" element={<CaseStudy />} />
            <Route path="notes" element={<Notes />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  )
}
