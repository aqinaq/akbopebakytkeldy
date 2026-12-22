// Everything about me that is not a project. Edit here; components only read it.
import type { L } from './types'
import { B } from './base'

export const profile = {
  name: 'Akbope',
  fullName: 'Akbope Bakytkeldy',
  role: { en: 'Product designer & full-stack developer', kk: 'Өнім дизайнері және full-stack әзірлеуші' } as L,
  location: { en: 'Astana, Kazakhstan', kk: 'Астана, Қазақстан' } as L,
  portrait: `${B}akbope-portrait.webp`,
  cv: { en: `${B}akbope-cv.pdf`, kk: `${B}akbope-cv.pdf` },

  email: 'bopebaqytkeldy@gmail.com',
  links: [
    { id: 'telegram', label: 'Telegram', handle: '@akiboupie', href: 'https://t.me/akiboupie' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'akbope-bakytkeldy', href: 'https://www.linkedin.com/in/akbope-bakytkeldy-b8a1332aa/' },
    { id: 'github', label: 'GitHub', handle: 'aqinaq', href: 'https://github.com/aqinaq' },
  ],
  /** The previous portfolio, kept online as an archive. */
  archiveUrl: 'https://akiboupie.vercel.app/',
}

export const hero = {
  /** The line under my name on the 3D home page. */
  tagline: {
    en: 'I design interfaces, then build them into real products people use.',
    kk: 'Интерфейсті жобалаймын, сосын оны адамдар қолданатын нақты өнімге айналдырамын.',
  } as L,
  /** Three short facts under the tagline on the 3D home page. */
  bits: [
    { en: 'Software Engineering · AITU, class of 2027', kk: 'Бағдарламалық инженерия · AITU, 2027 түлегі' },
    { en: 'Frontend intern at NBER & KXTrude', kk: 'NBER және KXTrude-та фронтенд тағылымдамашы' },
    { en: '12 products shipped in Kazakh, Russian & English', kk: 'Қазақша, орысша, ағылшынша 12 өнім жасадым' },
  ] as L[],
  status: { en: 'Open to junior product design & frontend roles', kk: 'Junior өнім дизайнері және frontend қызметтеріне ашықпын' } as L,
  kicker: { en: 'Product designer who ships the code', kk: 'Кодын өзі жазатын өнім дизайнері' } as L,
  intro: {
    en: 'I’m a third-year Software Engineering student at Astana IT University, class of 2027. I design interfaces, then build them into working products: twelve so far, in Kazakh, Russian and English.',
    kk: 'Astana IT University-дің «Бағдарламалық инженерия» мамандығының 3-курс студентімін, 2027 жылғы түлекпін. Интерфейсті жобалаймын, сосын оны жұмыс істейтін өнімге айналдырамын. Қазірге дейін он екі жоба жасадым: қазақша, орысша және ағылшынша.',
  } as L,
}

/** The four tiles a recruiter reads first. */
export const facts: { label: L; value: L; tint: string }[] = [
  { tint: '#7fd1ff', label: { en: 'What I do', kk: 'Не істеймін' }, value: { en: 'Product design + full-stack development', kk: 'Өнім дизайны + full-stack әзірлеу' } },
  { tint: '#c49bff', label: { en: 'Shipped', kk: 'Жасалғаны' }, value: { en: '12 projects · 1 commercial site', kk: '12 жоба · 1 коммерциялық сайт' } },
  { tint: '#ff8fc7', label: { en: 'Languages', kk: 'Тілдер' }, value: { en: 'Kazakh · Russian · English (working proficiency) · learning Spanish', kk: 'Қазақша · Орысша · Ағылшынша (жұмыс деңгейі) · испан тілін үйренудемін' } },
  { tint: '#ffb38a', label: { en: 'Based in', kk: 'Қаладамын' }, value: { en: 'Astana · open to remote', kk: 'Астана · қашықтан да ашықпын' } },
]

export const about = {
  title: { en: 'Hello, I’m Akbope.', kk: 'Сәлем, мен Ақбөпе.' } as L,
  paragraphs: [
    {
      en: 'I like creating useful little worlds: a quieter place to read, a better way to learn, a tool that helps someone find their focus. I care about how things feel, and how they work underneath.',
      kk: 'Оқуға арналған тыныш орын, үйренудің ыңғайлы жолы, зейін қоюға көмектесетін құрал сияқты пайдалы шағын әлемдер жасағанды ұнатамын. Маған өнімнің әсері де, ішкі жұмысы да маңызды.',
    },
    {
      en: 'Most of my work sits between product thinking, visual design and code. I take an idea from problem framing and user flows through interface design, implementation and testing, often alone, end to end.',
      kk: 'Жұмысым өнімдік ойлау, визуалды дизайн және код тоғысқан жерде. Идеяны мәселені анықтаудан және пайдаланушы жолынан бастап, интерфейс дизайны, бағдарламалау және тестілеуге дейін көбіне өзім басынан аяғына дейін жеткіземін.',
    },
    {
      en: 'Away from the screen I listen to music, read, sew, bead and make DIY things. I’m a big fan of K-pop creative producers and the way they build a whole identity for each group: concept, visuals, sound and story. That is the kind of thinking I bring to products.',
      kk: 'Экраннан тыс уақытта музыка тыңдаймын, кітап оқимын, тігемін, моншақтан бұйым жасаймын, қолөнермен айналысамын. K-pop шығармашылық продюсерлерінің әр топқа тұтас бейне жасайтынына тәнтімін: концепция, визуал, дыбыс және оқиға. Өнім жасағанда да осылай ойлаймын.',
    },
    {
      en: 'I’m an extravert, and the best part of school and university for me has always been the people. I’m looking for a young, lively team where the work is serious and the time together is fun.',
      kk: 'Мен экстравертпін, мектеп пен университеттегі ең жақсы кезім әрқашан достарыммен, құрбыларыммен өткен уақыт болды. Жұмысқа байыпты қарайтын, бірге уақыт өткізу қызық болатын жас, көңілді команда іздеймін.',
    },
  ] as L[],
  motto: { en: 'Everything happens for a reason.', kk: 'Әр нәрсенің өз себебі бар.' } as L,
}

/** "How I work": what makes my process different. */
export const principles: { title: L; body: L; tint: string }[] = [
  {
    tint: '#7fd1ff',
    title: { en: 'Design and build in one head', kk: 'Дизайн мен код бір қолда' },
    body: {
      en: 'I don’t hand designs over a wall. The same person who drew the flow writes the API, so decisions survive contact with reality.',
      kk: 'Макетті біреуге беріп, кетіп қалмаймын. Жолды сызған адам API-ді де өзі жазады, сондықтан шешімдер іс жүзінде де сақталады.',
    },
  },
  {
    tint: '#c49bff',
    title: { en: 'Kazakh-first, multilingual by default', kk: 'Алдымен қазақша, бірден көптілді' },
    body: {
      en: 'Most of my products work in two or more languages from day one: layouts that survive longer strings, copy that reads naturally, not like a machine translation.',
      kk: 'Жобаларымның көбі алғашқы күннен екі не одан да көп тілде жұмыс істейді: ұзын мәтінге шыдайтын макет, аударма емес, табиғи оқылатын мәтін.',
    },
  },
  {
    tint: '#ff8fc7',
    title: { en: 'Honest product language', kk: 'Шынайы өнім тілі' },
    body: {
      en: 'No invented logos, testimonials or metrics. If an outcome has not been measured, my case studies say so, and the evidence I do show can be checked.',
      kk: 'Ойдан шығарылған логотип, пікір не сан жоқ. Нәтиже өлшенбесе, жоба тарихында солай жазамын, ал көрсеткен дәлелдерімді тексеруге болады.',
    },
  },
]

export const skills: { title: L; items: string[] }[] = [
  {
    title: { en: 'Product + design', kk: 'Өнім + дизайн' },
    items: ['Product definition', 'User flows', 'Prototyping', 'Usability testing', 'Interface design', 'Responsive systems', 'Interaction design', 'Accessibility'],
  },
  {
    title: { en: 'Engineering', kk: 'Бағдарламалау' },
    items: ['Frontend', 'Backend APIs', 'Authentication', 'Relational databases', 'Automated testing', 'Offline-first PWAs', 'Deployment'],
  },
  {
    title: { en: 'Tools', kk: 'Құралдар' },
    items: ['Figma', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Express', 'PostgreSQL', 'Supabase', 'Python', 'Three.js'],
  },
]

export const experience: { when: string; title: L; where: L; note?: L }[] = [
  {
    when: 'Dec 2026 – now',
    title: { en: 'Frontend developer intern', kk: 'Фронтенд-әзірлеуші тағылымдамашы' },
    where: { en: 'National Bureau of Economic Research of Kazakhstan · Astana, hybrid', kk: 'National Bureau of Economic Research of Kazakhstan · Астана, гибрид' },
    note: {
      en: 'AITU × NBER dual education program. Building dashboard components (indicators, filters, tables) for the digital profile of a government agency, the Ministry of Economy.',
      kk: 'AITU × NBER дуальды оқыту бағдарламасы. Мемлекеттік органның (Экономика министрлігі) цифрлық профиліне арналған дашборд компоненттерін (индикаторлар, сүзгілер, кестелер) жасаймын.',
    },
  },
  {
    when: 'Nov 2026 – now',
    title: { en: 'Creative design & frontend development intern', kk: 'Креативті дизайн және фронтенд тағылымдамашы' },
    where: { en: 'KXTrude · Astana', kk: 'KXTrude · Астана' },
    note: { en: 'Live four-language company website and an internal CRM the team uses daily.', kk: 'Төрт тілдегі компания сайты және команда күнде қолданатын ішкі CRM.' },
  },
  {
    when: '2026',
    title: { en: 'Independent products', kk: 'Тәуелсіз өнімдер' },
    where: { en: 'Self-initiated', kk: 'Өз бастамаммен' },
    note: { en: 'Focus10, Agylshyn, Mountain, AIELTS and more, designed and built end to end.', kk: 'Focus10, Agylshyn, Mountain, AIELTS және т.б. басынан аяғына дейін өзім жасадым.' },
  },
  {
    when: 'until Jun 2027',
    title: { en: 'BSc Software Engineering, 3rd year · class of 2027', kk: 'Бакалавриат, «Бағдарламалық инженерия», 3-курс · 2027 түлегі' },
    where: { en: 'Astana IT University · Astana', kk: 'Astana IT University · Астана' },
  },
]

export const posterSeries: Record<string, L> = {
  all: { en: 'All', kk: 'Барлығы' },
  main: { en: 'Singles', kk: 'Жеке жұмыстар' },
  sushi: { en: 'Shinkai Sushi', kk: 'Shinkai Sushi' },
  claude: { en: 'Claude carousel', kk: 'Claude каруселі' },
  dessert: { en: 'Jardin des Macarons', kk: 'Jardin des Macarons' },
}
