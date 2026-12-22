// News / notes feed. Newest first is not required: the site sorts by date.
// To post: copy one entry, change slug, date, text. `kk` can be left out until translated.
import type { Note } from './types'

export const notes: Note[] = [
  {
    slug: 'new-portfolio',
    date: '2026-12-20',
    tag: { en: 'Studio log', kk: 'Студия жазбасы' },
    title: { en: 'A new home for my work', kk: 'Жұмыстарыма жаңа үй' },
    body: {
      en: 'I rebuilt my portfolio around one idea: a look inside my head. Click the 3D head and it turns to glass; each part of the brain inside opens a section of my work. If you’d rather skim, the simple version has every case study one click away.',
      kk: 'Портфолиомды бір идея төңірегінде қайта жасадым: басымның ішіне көз салу. 3D басты бассаңыз, ол шыныға айналады, ал ішіндегі мидың әр бөлігі жұмысымның бір бөлімін ашады. Жылдам қарағыңыз келсе, қарапайым нұсқада әр жоба тарихы бір басу қашықтықта.',
    },
  },
  {
    slug: 'old-portfolio-archive',
    date: '2026-12-19',
    tag: { en: 'Archive', kk: 'Мұрағат' },
    title: { en: 'The meadow stays online', kk: 'Жайлау онлайн қала береді' },
    body: {
      en: 'My previous portfolio, a 3D fantasy meadow with a treasure chest and a poster museum, stays online as an archive.',
      kk: 'Алдыңғы портфолиом, сандығы мен постер мұражайы бар 3D қиял-ғажайып жайлау, мұрағат ретінде онлайн қалады.',
    },
    link: { href: 'https://akiboupie.vercel.app/', label: { en: 'Visit the meadow ↗', kk: 'Жайлауға бару ↗' } },
  },
  {
    slug: 'kxtrude-live',
    date: '2026-06-01', // TODO: placeholder date, set the real launch date
    tag: { en: 'Work', kk: 'Жұмыс' },
    title: { en: 'KXTrude is live in four languages', kk: 'KXTrude сайты төрт тілде іске қосылды' },
    body: {
      en: 'During my internship I designed and built the website for an Astana engineering company, in English, Chinese, Russian and Kazakh, plus a CRM the team now uses daily.',
      kk: 'Тағылымдама кезінде астаналық инженерлік компанияның сайтын ағылшын, қытай, орыс және қазақ тілдерінде жобалап, жасадым. Сонымен бірге команда күнде қолданатын CRM құрдым.',
    },
    link: { href: '/work/kxtrude', label: { en: 'Read the case study →', kk: 'Жоба тарихын оқу →' } },
  },
]
