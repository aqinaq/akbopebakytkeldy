// Extracted from akiboupie.vercel.app (archive). Edit freely: text lives here, never in components.
import type { Project } from './types'
import { B } from './base'

export const projects: Project[] = [
  {
    "slug": "kxtrude",
    "name": "KXTrude",
    "year": "2026",
    "kind": "commercial",
    "featured": true,
    "url": "https://kxtrude.com/",
    "preview": `${B}evidence/kxtrude.webp`,
    "en": {
      "alt": "KXTrude extrusion die design and simulation website",
      "category": "Engineering · Commercial website",
      "typeLabel": "Commercial project",
      "problem": "Highly technical extrusion-die services, research and a simulation platform need to be understandable to manufacturers and partners across several languages.",
      "audience": "Manufacturers of plastic film, sheet and pipe, research partners and international clients evaluating KXTrude’s engineering services.",
      "constraints": [
        "Only the company’s original photography, videos, research figures and brand palette could be used; no synthetic engineering imagery.",
        "Four languages, including Simplified Chinese, had to share one content source.",
        "Long video galleries needed to stay fast and respect reduced-motion preferences."
      ],
      "journey": [
        "Understand the offer",
        "Explore services",
        "Review case studies",
        "Watch the platform demo",
        "Discuss a project"
      ],
      "metrics": [
        "4 languages",
        "16 localized pages",
        "15 images · 15 videos"
      ],
      "accessibility": "Content is readable without JavaScript. A persistent motion toggle and the system reduced-motion setting pause autoplay loops; the language menu supports keyboard navigation.",
      "next": "Complete visual QA on mobile and confirm end-to-end contact-form delivery with the team.",
      "role": "Internship · Web design",
      "responsibility": "Internship · Web design",
      "status": "Internship · Live commercial website for an Astana engineering company.",
      "description": "The live website for KXTrude, an Astana engineering company that designs and simulates polymer extrusion dies, plus an internal CRM for the team, built during my internship.",
      "overview": "The live website for KXTrude, an Astana engineering company that designs and simulates polymer extrusion dies, plus an internal CRM for the team, built during my internship.",
      "strategy": "Lead with clear service language, then support it with case studies, research, a platform demo and partners. One structured content source generates every language and page.",
      "decisions": [
        {
          "title": "Clarity before depth",
          "body": "The homepage moves from introduction to services, case studies, platform demo, resources and contact; full expertise sits behind disclosures."
        },
        {
          "title": "One source, four languages",
          "body": "A Python build generates English, Chinese, Russian and Kazakh pages with canonical and alternate-language links from shared content."
        },
        {
          "title": "Media that stays light",
          "body": "Video loops load only when visible and motion is enabled; a Cloudflare Worker adds byte-range streaming for seeking."
        },
        {
          "title": "A CRM for the team",
          "body": "An internal CRM replaces a shared spreadsheet for tracking companies, engineering opportunities and follow-ups, with a Supabase-backed team workspace and CSV import."
        }
      ],
      "capabilities": [
        "HTML, CSS & JavaScript",
        "Python static build",
        "EN · ZH · RU · KK",
        "Cloudflare Workers",
        "Video gallery",
        "Contact form",
        "Internal CRM · React & Supabase"
      ],
      "technical": "Website: HTML / CSS / JavaScript / Python generator / Cloudflare Workers. CRM: React / Vite / Supabase PostgreSQL & Auth / Cloudflare Pages",
      "validation": "Structure, locale, navigation and media-search checks run against the generated site. Business outcomes have not been measured.",
      "outcome": "A live four-language company website with services, case studies, research highlights, a 30-item media gallery and a project enquiry form, plus an internal CRM in daily use for the team.",
      "result": "A live four-language company website with services, case studies, research highlights, a 30-item media gallery and a project enquiry form, plus an internal CRM in daily use for the team.",
      "screens": [
        {
          "src": `${B}evidence/kxtrude.webp`,
          "alt": "KXTrude website homepage",
          "label": "01 / Homepage",
          "note": "Engineering services and the die-design platform introduced in one clear opening."
        }
      ]
    },
    "kk": {
      "alt": "KXTrude экструзиялық фильераларды жобалау және модельдеу сайты",
      "category": "Инженерия · Коммерциялық сайт",
      "typeLabel": "Коммерциялық жоба",
      "problem": "Экструзиялық фильераларға қатысты күрделі техникалық қызметтер, зерттеулер мен модельдеу платформасы өндірушілер мен серіктестерге бірнеше тілде түсінікті болуы керек.",
      "audience": "Пластик пленка, парақ және құбыр өндірушілері, зерттеу серіктестері және KXTrude инженерлік қызметтерін қарастырып жүрген халықаралық клиенттер.",
      "constraints": [
        "Тек компанияның өз фотолары, бейнелері, зерттеу суреттері және бренд палитрасы қолданылды; жасанды инженерлік бейнелер пайдаланылмады.",
        "Төрт тіл, оның ішінде жеңілдетілген қытай тілі, бір ортақ мазмұн көзінен жасалуы керек болды.",
        "Ұзын бейне галереялары жылдам жұмыс істеп, қозғалысты азайту баптауын ескеруі тиіс болды."
      ],
      "journey": [
        "Ұсыныспен танысу",
        "Қызметтерді қарау",
        "Орындалған жобаларды көру",
        "Платформа демосын көру",
        "Жобаны талқылау"
      ],
      "metrics": [
        "4 тіл",
        "16 аударылған бет",
        "15 сурет · 15 бейне"
      ],
      "accessibility": "Мазмұнды JavaScript-сіз де оқуға болады. Тұрақты қозғалыс қосқышы және жүйедегі қозғалысты азайту баптауы автоойнату циклдерін тоқтатады; тіл мәзірі пернетақтамен басқарылады.",
      "next": "Мобильді нұсқаның визуалды тексерісін аяқтау және байланыс формасының хаттары командаға толық жететінін растау.",
      "role": "Тағылымдама · Веб-дизайн",
      "responsibility": "Тағылымдама · Веб-дизайн",
      "status": "Тағылымдама · Астанадағы инженерлік компанияның жұмыс істеп тұрған коммерциялық сайты.",
      "description": "Полимер экструзиясына арналған фильераларды жобалап, модельдейтін астаналық инженерлік компания KXTrude-тың жұмыс істеп тұрған сайты және команданың ішкі CRM жүйесі. Тағылымдама кезінде жасадым.",
      "overview": "Полимер экструзиясына арналған фильераларды жобалап, модельдейтін астаналық инженерлік компания KXTrude-тың жұмыс істеп тұрған сайты және команданың ішкі CRM жүйесі. Тағылымдама кезінде жасадым.",
      "strategy": "Алдымен қызметтерді түсінікті тілмен көрсету, содан кейін оны орындалған жобалармен, зерттеулермен, платформа демосымен және серіктестермен бекіту. Барлық тіл мен бет бір құрылымдалған мазмұн көзінен жасалады.",
      "decisions": [
        {
          "title": "Алдымен айқындық, содан кейін тереңдік",
          "body": "Басты бет таныстырудан қызметтерге, орындалған жобаларға, платформа демосына, материалдарға және байланысқа қарай жүреді; толық сараптама ашылмалы бөлімдерде тұр."
        },
        {
          "title": "Бір дереккөз, төрт тіл",
          "body": "Python құрастыруы ортақ мазмұннан ағылшын, қытай, орыс және қазақ беттерін canonical және баламалы тіл сілтемелерімен жасайды."
        },
        {
          "title": "Жеңіл медиа",
          "body": "Бейне циклдері тек көрінгенде және қозғалыс қосулы болғанда жүктеледі; Cloudflare Worker бейнені айналдыру үшін byte-range ағынын қосады."
        },
        {
          "title": "Командаға арналған CRM",
          "body": "Ішкі CRM ортақ кестенің орнына компанияларды, инженерлік мүмкіндіктерді және кейінгі байланыстарды бақылайды; оның Supabase негізіндегі командалық кеңістігі және CSV импорты бар."
        }
      ],
      "capabilities": [
        "HTML, CSS және JavaScript",
        "Python статикалық құрастыру",
        "EN · ZH · RU · KK",
        "Cloudflare Workers",
        "Бейне галерея",
        "Байланыс формасы",
        "Ішкі CRM · React және Supabase"
      ],
      "technical": "Сайт: HTML / CSS / JavaScript / Python генераторы / Cloudflare Workers. CRM: React / Vite / Supabase PostgreSQL және Auth / Cloudflare Pages",
      "validation": "Жасалған сайтта құрылым, тілдер, навигация және медиа іздеу тексерістері орындалады. Бизнес нәтижелері өлшенбеген.",
      "outcome": "Қызметтері, орындалған жобалары, зерттеу нәтижелері, 30 элементтен тұратын медиа галереясы және жобаға өтінім формасы бар төрттілді компания сайты, сондай-ақ команда күнделікті қолданатын ішкі CRM.",
      "result": "Қызметтері, орындалған жобалары, зерттеу нәтижелері, 30 элементтен тұратын медиа галереясы және жобаға өтінім формасы бар төрттілді компания сайты, сондай-ақ команда күнделікті қолданатын ішкі CRM.",
      "screens": [
        {
          "src": `${B}evidence/kxtrude.webp`,
          "alt": "KXTrude сайтының басты беті",
          "label": "01 / Басты бет",
          "note": "Инженерлік қызметтер мен фильера жобалау платформасы бір айқын кіріспеде таныстырылады."
        }
      ]
    }
  },
  {
    "slug": "focus10",
    "name": "Focus10",
    "year": "2026",
    "kind": "product",
    "featured": true,
    "url": "https://focus10-ten.vercel.app/",
    "codeUrl": "https://github.com/aqinaq/focus10",
    "preview": `${B}projects/focus10.webp`,
    "en": {
      "alt": "Time tracker dashboard with active timer and a weekly bar chart",
      "label": "Full-stack productivity app",
      "category": "Productivity · Business tools",
      "status": "Independent project · Live product",
      "description": "A task and time-tracking product with a no-sign-up live demo, built for freelancers who need evidence of where their working hours go.",
      "role": "Full-stack product development",
      "capabilities": [
        "React",
        "Express",
        "PostgreSQL",
        "Interactive demo",
        "Authentication",
        "Weekly reporting",
        "CSV export",
        "Automated API tests"
      ],
      "overview": "Focus10 joins tasks, projects and time records so independent workers can move from “what should I do?” to “where did the week go?” without maintaining separate systems.",
      "problem": "Timers capture hours but often lose the work’s context. Task tools hold context but do not explain how time was actually spent.",
      "audience": "Freelancers and independent professionals balancing several projects and needing a practical view of billable and non-billable work.",
      "constraints": [
        "Timing must feel instant and reliable.",
        "Sessions and account data require secure handling.",
        "Reports need to remain understandable with sparse or imperfect data."
      ],
      "strategy": "Connect each running timer to a concrete task and project. Let people experience the complete workflow in a private 30-day demo workspace before asking them to create an account.",
      "journey": [
        "Plan task",
        "Start timer",
        "Work",
        "Stop",
        "Review week",
        "Export"
      ],
      "decisions": [
        {
          "title": "One-click tracking",
          "body": "The primary action starts time with minimal setup."
        },
        {
          "title": "Context travels with time",
          "body": "Every record remains connected to its task and project."
        },
        {
          "title": "Ownership by default",
          "body": "CSV export gives users a portable copy of their own records."
        }
      ],
      "technical": "A React frontend connects to an Express API and PostgreSQL data model. Guest workspaces, account conversion, protected sessions, reporting queries, CSV export, a guided tour and automated API tests cover the core product path.",
      "accessibility": "Timer state is communicated with text as well as color. Controls are keyboard reachable, and account/session behavior is designed around clear ownership and predictable sign-out.",
      "result": "Live independent product with a bilingual marketing site, interactive sample workspace and account flow. Usage and productivity outcomes have not been measured yet.",
      "learned": "Time data becomes meaningful only when it remains attached to the intention behind the work.",
      "next": "Add stronger interruption handling, refine weekly insights and expand automated coverage around session edge cases.",
      "typeLabel": "Working product",
      "responsibility": "I owned product definition, interaction design, the React interface, Express API, PostgreSQL model, authentication, testing and deployment.",
      "alternatives": [
        "I rejected a signup-first trial because it hid the product before trust was earned; the guest workspace exposes the complete workflow immediately.",
        "I rejected an application-only check for concurrent timers because two requests can race; a per-user PostgreSQL advisory lock serializes starts and a partial unique index remains the final invariant.",
        "I rejected invented customer logos, testimonials and adoption numbers; the marketing site uses verifiable product and test evidence instead."
      ],
      "validation": "The repository documents 127 automated tests against real PostgreSQL via PGlite. They cover guest mode, account conversion, validation, password hashing, session expiry, user isolation, timer invariants, reporting, CSV escaping, security headers and rate limiting.",
      "outcome": "A live bilingual product with a no-sign-up 30-day guest workspace, account conversion, weekly and 28-day reporting, RFC 4180 CSV export, secure sessions and database-enforced timer integrity.",
      "metrics": [
        "127 automated tests",
        "Advisory lock + partial unique index",
        "30-day private guest workspace",
        "RFC 4180 CSV export"
      ],
      "screens": [
        {
          "src": `${B}evidence/focus10-dashboard.webp`,
          "alt": "Focus10 dashboard with tasks, projects and a weekly chart",
          "label": "01 / Connected workspace",
          "note": "Tasks, projects and time records share one working context."
        },
        {
          "src": `${B}evidence/focus10-timer.webp`,
          "alt": "Focus10 active timer controls",
          "label": "02 / Timer state",
          "note": "The server remains authoritative; returning to the tab resynchronizes timer state."
        },
        {
          "src": `${B}evidence/focus10-reports.webp`,
          "alt": "Focus10 weekly report and project breakdown",
          "label": "03 / Evidence and export",
          "note": "Weekly reporting stays readable and records remain portable through CSV."
        }
      ],
      "architecture": [
        "React client",
        "Express API",
        "Session + ownership checks",
        "PostgreSQL invariants",
        "Reports + RFC 4180 export"
      ]
    },
    "kk": {
      "label": "Уақытты басқаруға арналған full-stack қолданба",
      "category": "Өнімділік · Жұмыс құралдары",
      "typeLabel": "Жұмыс істейтін өнім",
      "status": "Тәуелсіз жоба · Қолжетімді өнім",
      "description": "Фрилансерлердің жұмыс уақыты қайда кететінін көрсететін тапсырма және уақыт есебі. Тіркелусіз толық демо нұсқасын пайдалануға болады.",
      "role": "Өнімді толық әзірлеу",
      "capabilities": [
        "React",
        "Express",
        "PostgreSQL",
        "Интерактивті демо",
        "Аутентификация",
        "Апталық есеп",
        "CSV экспорты",
        "API автоматты тестілері"
      ],
      "overview": "Focus10 тапсырмаларды, жобаларды және уақыт жазбаларын біріктіреді. Жеке маман жоспарлаудан апталық қорытындыға дейін бір жүйемен жұмыс істейді.",
      "problem": "Таймерлер сағаттарды есептейді, бірақ жұмыстың мәнмәтінін жоғалтуы мүмкін. Тапсырма құралдары мәнмәтінді сақтайды, алайда уақыттың нақты жұмсалуын көрсетпейді.",
      "audience": "Бірнеше жобаны қатар жүргізетін және ақылы әрі ақысыз жұмыс уақытын ажыратқысы келетін фрилансерлер мен жеке мамандар.",
      "constraints": [
        "Уақыт есебі жылдам әрі сенімді болуы керек.",
        "Сессиялар мен аккаунт деректерін қауіпсіз өңдеу қажет.",
        "Аз немесе толық емес деректермен де есеп түсінікті болуы тиіс."
      ],
      "responsibility": "Өнімді анықтау, өзара әрекеттесу дизайны, React интерфейсі, Express API, PostgreSQL моделі, аутентификация, тестілеу және жариялауға жауап бердім.",
      "strategy": "Әр таймерді нақты тапсырма және жобамен байланыстыру. Тіркелмес бұрын өнімнің бүкіл жұмыс барысын 30 күндік жеке демо кеңістігінде сынауға мүмкіндік беру.",
      "journey": [
        "Тапсырманы жоспарлау",
        "Таймерді қосу",
        "Жұмыс істеу",
        "Тоқтату",
        "Аптаны талдау",
        "Экспорттау"
      ],
      "decisions": [
        {
          "title": "Бір басумен есептеу",
          "body": "Негізгі әрекет уақыт есебін ең аз дайындықпен бастайды."
        },
        {
          "title": "Уақытпен бірге мәнмәтін де сақталады",
          "body": "Әр жазба өз тапсырмасына және жобасына байланыстырылған."
        },
        {
          "title": "Деректер пайдаланушыға тиесілі",
          "body": "CSV экспорты жеке жазбалардың көшірмесін алуға мүмкіндік береді."
        }
      ],
      "alternatives": [
        "Тіркелуді міндеттейтін сынақтың орнына толық жұмыс барысын бірден көрсететін қонақ кеңістігін таңдадым.",
        "Қатар басталған таймерлерді тек қолданбада тексеру жеткіліксіз: PostgreSQL advisory lock іске қосуды кезекке қояды, ал шартты бірегей индекс дерекқорда шектеуді бекітеді.",
        "Ойдан шығарылған клиент логотиптері, пікірлер мен қолданушы сандарының орнына өнім мен тестілердің тексерілетін дәлелдерін қолдандым."
      ],
      "technical": "React интерфейсі Express API және PostgreSQL дерекқорына қосылады. Қонақ кеңістігі, аккаунтқа көшу, қорғалған сессиялар, есептер, CSV экспорты, таныстыру туры және API тестілері негізгі жұмыс жолын қамтиды.",
      "accessibility": "Таймер күйі түспен де, мәтінмен де беріледі. Басқару пернетақтадан қолжетімді; аккаунт пен сессия әрекеттері деректердің иесін және жүйеден шығуды анық көрсетеді.",
      "validation": "Репозиторийде PGlite арқылы нақты PostgreSQL-де орындалатын 127 автоматты тест құжатталған. Олар қонақ режимін, аккаунтқа көшуді, енгізуді тексеруді, құпиясөз хэштеуін, сессия мерзімін, пайдаланушыларды оқшаулауды, таймер шектеулерін, есептерді, CSV экрандауын, қауіпсіздік тақырыптарын және сұрау жиілігін шектеуді қамтиды.",
      "outcome": "Тіркелусіз 30 күндік қонақ кеңістігі, аккаунтқа көшу, апталық және 28 күндік есептер, RFC 4180 CSV экспорты, қауіпсіз сессиялар және дерекқор деңгейіндегі таймер тұтастығы бар екітілді өнім.",
      "result": "Екітілді таныстыру сайты, интерактивті демо кеңістігі және аккаунт ағыны бар тәуелсіз өнім. Қолданылу және өнімділік нәтижелері әзірге өлшенген жоқ.",
      "learned": "Уақыт деректері жұмыстың бастапқы мақсатымен байланысқанда ғана мағыналы болады.",
      "next": "Үзілістерді өңдеуді жетілдіру, апталық қорытындыларды жақсарту және сессияның шеткі жағдайларына арналған тестілерді көбейту.",
      "metrics": [
        "127 автоматты тест",
        "Advisory lock + шартты бірегей индекс",
        "30 күндік жеке қонақ кеңістігі",
        "RFC 4180 CSV экспорты"
      ],
      "architecture": [
        "React клиенті",
        "Express API",
        "Сессия мен иелікті тексеру",
        "PostgreSQL шектеулері",
        "Есептер және RFC 4180 экспорты"
      ],
      "screens": [
        {
          "src": `${B}evidence/focus10-dashboard.webp`,
          "alt": "Focus10 dashboard with tasks, projects and a weekly chart",
          "label": "01 / Біртұтас жұмыс кеңістігі",
          "note": "Тапсырмалар, жобалар және уақыт жазбалары бір мәнмәтінде."
        },
        {
          "src": `${B}evidence/focus10-timer.webp`,
          "alt": "Focus10 active timer controls",
          "label": "02 / Таймер күйі",
          "note": "Сервер — негізгі дереккөзі; бетке оралғанда таймер күйі қайта синхрондалады."
        },
        {
          "src": `${B}evidence/focus10-reports.webp`,
          "alt": "Focus10 weekly report and project breakdown",
          "label": "03 / Есептер мен экспорт",
          "note": "Апталық есеп түсінікті, ал жазбаларды CSV арқылы алып кетуге болады."
        }
      ]
    }
  },
  {
    "slug": "agylshyn",
    "name": "Agylshyn",
    "year": "2026",
    "kind": "product",
    "featured": true,
    "url": "https://aqinaq.github.io/agylshyn/",
    "codeUrl": "https://github.com/aqinaq/agylshyn",
    "preview": `${B}projects/agylshyn.webp`,
    "en": {
      "alt": "Agylshyn learning platform overview showing its Kazakh-language introduction and course library statistics",
      "label": "Full-stack learning platform",
      "category": "Learning · Practice system",
      "status": "Independent project · Live product",
      "description": "A bilingual practice platform that turns Cambridge grammar, vocabulary and IELTS coursebooks into one connected learning loop.",
      "role": "Product design, learning-system design, content engineering and full-stack development",
      "capabilities": [
        "Instant answer checking",
        "Progressive hints",
        "Mistake practice",
        "Spaced repetition",
        "Teacher dashboard",
        "Kazakh & English",
        "Offline PWA"
      ],
      "overview": "Agylshyn brings exercises from a broad Cambridge coursebook library into one browser-based workspace. Learners answer, get immediate feedback, revisit mistakes and build long-term recall without moving between disconnected tools.",
      "problem": "A coursebook provides strong material, but the learning loop around it is fragmented: checking answers, tracking progress, collecting mistakes and knowing what to review next all require separate effort.",
      "audience": "Kazakh- and English-speaking independent learners, IELTS students and teachers who want a clearer view of practice across multiple coursebooks.",
      "constraints": [
        "Exercises extracted from source books need careful validation and deterministic repair.",
        "Feedback should support learning without revealing every answer too early.",
        "The core experience needs to remain useful without requiring an account or a constant connection."
      ],
      "strategy": "Treat every book as part of the same practice system. Instant checking creates the first feedback loop; progressive hints preserve productive effort; mistakes and saved words then return through focused practice and spaced repetition.",
      "journey": [
        "Choose a book",
        "Answer",
        "Use a hint",
        "Check",
        "Review mistakes",
        "Return with SRS"
      ],
      "decisions": [
        {
          "title": "One library, one loop",
          "body": "Grammar, vocabulary and IELTS materials share the same progress and review model."
        },
        {
          "title": "Help in stages",
          "body": "Hints reveal structure and first letters before showing the full answer."
        },
        {
          "title": "Progress with evidence",
          "body": "Accuracy, coverage, activity and weak areas stay distinct instead of collapsing into one score."
        }
      ],
      "technical": "A browser-first PWA combines structured exercise data, deterministic content-build tools, instant answer validation, local progress storage, import and export, offline caching and optional account sync. The interface supports both learner practice and a class-level teacher view.",
      "accessibility": "Inputs have descriptive labels, result changes are announced, keyboard states remain visible and active locations are identified. The bilingual interface, light and dark themes, and mobile navigation keep the experience usable across contexts.",
      "result": "Live learning platform with a connected book library, mistake review, spaced repetition, progress views, offline support and teacher workflows.",
      "learned": "A digital learning tool becomes more valuable when it strengthens the practice around trusted material instead of trying to replace the material itself.",
      "next": "Keep auditing extracted content, refine the review schedule with learner behaviour and test teacher insights with real classes.",
      "typeLabel": "Working product",
      "responsibility": "I owned the learning-system design, bilingual UX, structured content pipeline, answer validation, progress model, offline behavior, teacher view and deployment checks.",
      "alternatives": [
        "I kept questions anchored to their source books instead of pretending to replace the books; the product strengthens practice around trusted material.",
        "I removed content sets whose OCR could not be audited reliably rather than shipping a larger but less trustworthy library.",
        "I separated accuracy, coverage and weak areas instead of compressing learning into one motivational score."
      ],
      "validation": "The content build reports 13 books, 937 units or test sections and 21,562 tracked questions. Automated checks cover data integrity, answer matching, mobile behavior, dialogs, mistakes, SRS, classes, bilingual explanations, progress persistence, audio and PDF sources; CI runs on pushes and pull requests.",
      "outcome": "A live bilingual learning platform with instant checking, progressive hints, mistake practice, spaced repetition, offline support, teacher workflows and an audited content pipeline.",
      "metrics": [
        "21,562 tracked questions",
        "937 units and test sections",
        "13 books",
        "Automated browser and data checks"
      ],
      "screens": [
        {
          "src": `${B}evidence/agylshyn-library.webp`,
          "alt": "Agylshyn course library and learning overview",
          "label": "01 / One library",
          "note": "Grammar, vocabulary and IELTS material enter the same practice system."
        },
        {
          "src": `${B}projects/agylshyn.webp`,
          "alt": "Agylshyn bilingual introduction and course statistics",
          "label": "02 / Clear scope",
          "note": "Book, unit and question counts are generated from audited content."
        }
      ],
      "architecture": [
        "Structured book data",
        "Practice + instant checks",
        "Progressive hints",
        "Mistake queue",
        "Spaced repetition + teacher view"
      ]
    },
    "kk": {
      "label": "Толық оқу платформасы",
      "category": "Оқу · Жаттығу жүйесі",
      "typeLabel": "Жұмыс істейтін өнім",
      "status": "Тәуелсіз жоба · Қолжетімді өнім",
      "description": "Cambridge грамматика, сөздік және IELTS оқулықтарын біртұтас оқу цикліне біріктіретін екітілді жаттығу платформасы.",
      "role": "Өнім дизайны, оқу жүйесін жобалау, контентті өңдеу және full-stack әзірлеу",
      "capabilities": [
        "Жауапты бірден тексеру",
        "Кезеңдік көмек",
        "Қателермен жұмыс",
        "Аралық қайталау",
        "Мұғалім панелі",
        "Қазақша және ағылшынша",
        "Офлайн PWA"
      ],
      "overview": "Agylshyn Cambridge оқулықтарының жаттығуларын браузердегі бір жұмыс кеңістігіне жинайды. Оқушылар жауап беріп, жедел кері байланыс алады, қателерге оралады және білімін бекітеді.",
      "problem": "Жауапты тексеру, ілгерілеуді бақылау, қателерді жинау және келесі қайталауды жоспарлау бөлек күш жұмсауды талап етеді.",
      "audience": "Қазақша және ағылшынша оқитын дербес үйренушілер, IELTS оқушылары және бірнеше оқулықпен жұмыс істейтін мұғалімдер.",
      "constraints": [
        "Кітаптан алынған тапсырмаларды мұқият тексеріп, қайталанатын ережелермен түзету қажет.",
        "Көмек жауапты тым ерте ашпай, үйренуге қолдау көрсетуі керек.",
        "Негізгі жұмыс аккаунтсыз және тұрақты интернетсіз де пайдалы болуы тиіс."
      ],
      "responsibility": "Оқу жүйесін, екітілді UX-ті, құрылымдалған контент ағынын, жауапты тексеруді, ілгерілеу моделін, офлайн жұмысты, мұғалім көрінісін және жариялау тексерулерін жасадым.",
      "strategy": "Барлық кітапты ортақ жаттығу жүйесіне қосу. Жедел тексеру кері байланыс береді, кезеңдік көмек ойлануға мүмкіндік қалдырады, ал қателер мен сөздер мақсатты және аралық қайталауға оралады.",
      "journey": [
        "Кітап таңдау",
        "Жауап беру",
        "Көмек алу",
        "Тексеру",
        "Қателерді қайталау",
        "SRS арқылы оралу"
      ],
      "decisions": [
        {
          "title": "Бір кітапхана, бір цикл",
          "body": "Грамматика, сөздік және IELTS материалдары ортақ ілгерілеу мен қайталау моделін қолданады."
        },
        {
          "title": "Кезең-кезеңімен көмек",
          "body": "Толық жауапқа дейін құрылым мен алғашқы әріптер көрсетіледі."
        },
        {
          "title": "Дәлелге негізделген ілгерілеу",
          "body": "Дәлдік, қамту, белсенділік және әлсіз тұстар бір ұпайға біріктірілмейді."
        }
      ],
      "alternatives": [
        "Кітаптарды алмастыруға ұмтылмай, тапсырмаларды бастапқы дереккөздерімен байланыстырдым.",
        "OCR сапасын сенімді тексеру мүмкін болмаған контент топтарын алып тастадым.",
        "Дәлдікті, қамтуды және әлсіз тұстарды бір ынталандыру ұпайына жинамай, бөлек көрсеттім."
      ],
      "technical": "Браузерлік PWA құрылымдалған тапсырма деректерін, детерминдік контент құрастыру құралдарын, жауапты жедел тексеруді, жергілікті сақтауды, импорт пен экспортты, офлайн кэшті және қосымша аккаунт синхрондауын біріктіреді. Оқушы жаттығуы мен сыныптың мұғалім көрінісі бар.",
      "accessibility": "Енгізу өрістері сипатталған, нәтиже өзгерістері хабарланады, пернетақта фокусы мен белсенді бөлімдер көрінеді. Екі тіл, ашық және қараңғы тақырыптар, мобильді навигация қолданылады.",
      "validation": "Контент құрастыру есебінде 13 кітап, 937 бөлім немесе тест секциясы және 21 562 сұрақ бар. Автоматты тексерулер дерек тұтастығын, жауап сәйкестігін, мобильді жұмысты, диалогтарды, қателерді, SRS-ті, сыныптарды, екітілді түсіндірмелерді, ілгерілеуді сақтауды, аудио мен PDF дереккөздерін қамтиды. CI push және pull request кезінде іске қосылады.",
      "outcome": "Жедел тексеру, кезеңдік көмек, қателермен жұмыс, аралық қайталау, офлайн қолдау, мұғалім құралдары және тексерілген контент ағыны бар екітілді платформа.",
      "result": "Біріктірілген кітапхана, қателерді қайталау, аралық қайталау, ілгерілеу көріністері, офлайн режим және мұғалім құралдары іске қосылған.",
      "learned": "Оқу құралы сенімді материалды алмастыруға тырыспай, оның айналасындағы жаттығуды күшейткенде құндырақ болады.",
      "next": "Алынған контентті тексеруді жалғастыру, қайталау кестесін оқушы әрекетіне қарай нақтылау және мұғалім құралдарын нақты сыныптарда сынау.",
      "metrics": [
        "21 562 сұрақ",
        "937 бөлім және тест секциясы",
        "13 кітап",
        "Браузер мен деректерді автоматты тексеру"
      ],
      "architecture": [
        "Кітаптың құрылымдалған деректері",
        "Жаттығу және жедел тексеру",
        "Кезеңдік көмек",
        "Қателер кезегі",
        "Аралық қайталау және мұғалім көрінісі"
      ],
      "screens": [
        {
          "src": `${B}evidence/agylshyn-library.webp`,
          "alt": "Agylshyn course library and learning overview",
          "label": "01 / Бір кітапхана",
          "note": "Грамматика, сөздік және IELTS материалдары ортақ жаттығу жүйесіне қосылады."
        },
        {
          "src": `${B}projects/agylshyn.webp`,
          "alt": "Agylshyn bilingual introduction and course statistics",
          "label": "02 / Нақты көлем",
          "note": "Кітап, бөлім және сұрақ саны тексерілген контенттен есептеледі."
        }
      ]
    }
  },
  {
    "slug": "mountain",
    "name": "Mountain",
    "year": "2026",
    "kind": "product",
    "featured": true,
    "url": "https://mountain-sepia.vercel.app/",
    "codeUrl": "https://github.com/aqinaq/mountain",
    "preview": `${B}projects/mountain.webp`,
    "en": {
      "alt": "Minimal reading interface showing a selected word, translation and reading progress",
      "label": "Full-stack learning product",
      "category": "Learning · Reading",
      "status": "Independent project · Currently testing",
      "description": "A private English-reading environment for books, articles and subtitles, with instant Kazakh translation and vocabulary review in context.",
      "role": "Product design and full-stack development",
      "capabilities": [
        "EPUB, PDF & text import",
        "Article import",
        "Markdown & subtitles",
        "Kazakh translation",
        "Vocabulary & progress",
        "Device connection"
      ],
      "overview": "Mountain keeps reading, understanding and review in one quiet environment. Readers can bring a book, article or subtitle file, investigate a word without leaving the page, and save useful vocabulary for later.",
      "problem": "Looking up unfamiliar language often breaks concentration. Separate dictionary and flashcard tools add friction between understanding a passage and remembering it.",
      "audience": "Independent English learners who read longer texts and want a private, focused way to build vocabulary in context.",
      "constraints": [
        "Imported files can vary widely in structure and quality.",
        "Dictionary help needs to inform without taking over the page.",
        "Personal libraries and reading progress require careful privacy choices."
      ],
      "strategy": "Design one continuous learning loop. A sample story and public-domain catalog explain the product before an import is required, while transparent storage controls keep the private library understandable.",
      "journey": [
        "Import",
        "Read",
        "Tap a word",
        "Understand",
        "Save",
        "Review"
      ],
      "decisions": [
        {
          "title": "Reading stays central",
          "body": "Definitions appear beside the text instead of replacing it."
        },
        {
          "title": "Context becomes memory",
          "body": "Saved words retain the passage that made them relevant."
        },
        {
          "title": "Progress without pressure",
          "body": "Tracking is informative and calm, not gamified for its own sake."
        }
      ],
      "technical": "The product handles EPUB, PDF, TXT, Markdown, subtitle and article ingestion, reading state, search, vocabulary records and one-time device connection as distinct flows joined by a shared content model.",
      "accessibility": "Reader preferences support comfortable text sizing and layout. Keyboard access, clear selection states and contrast are central; imported content remains private to the user’s library.",
      "result": "Currently testing. Learning outcomes have not been measured yet.",
      "learned": "The best assistance arrives in context and leaves quickly, allowing the reader to return to the text.",
      "next": "Improve import resilience, expand reading preferences and validate vocabulary review with longer-term readers.",
      "typeLabel": "Working product",
      "responsibility": "I owned product design and the full-stack implementation: multi-format ingestion, the reading surface, translation and vocabulary tools, private libraries, device linking, testing and deployment.",
      "alternatives": [
        "I parse and sanitize books into owned chapter HTML instead of embedding EPUB pages, which makes word-level interaction and selection reliable.",
        "I use a one-time device code instead of passwords so a private library can move between devices without a conventional signup flow.",
        "I keep reading and review in one product instead of sending learners between a reader, dictionary and flashcard app."
      ],
      "validation": "Node tests target silent failure modes: malformed article markup, safe-fetch restrictions, account races, one-time code redemption and schema migration. Database race tests use a real temporary SQLite file.",
      "outcome": "A working private reader for EPUB, PDF, text, subtitles and articles with contextual Kazakh translation, full-text search, vocabulary export, spaced review, reading progress and offline chapter access.",
      "metrics": [
        "5 import families",
        "One-time device linking",
        "SQLite FTS5 search",
        "Three-card vocabulary review"
      ],
      "screens": [
        {
          "src": `${B}evidence/mountain-library.webp`,
          "alt": "Mountain private reading library",
          "label": "01 / Private library",
          "note": "A reader can start with a sample, import a file or browse public-domain books."
        },
        {
          "src": `${B}projects/mountain.webp`,
          "alt": "Mountain reading view with a contextual word translation",
          "label": "02 / Help in context",
          "note": "Translation, pronunciation and saving appear without replacing the page."
        }
      ],
      "architecture": [
        "EPUB / PDF / text / article",
        "Sanitized chapters",
        "Reader + word index",
        "Translation + vocabulary",
        "Private library + offline cache"
      ]
    },
    "kk": {
      "label": "Толық оқу өнімі",
      "category": "Оқу · Мәтін оқу",
      "typeLabel": "Жұмыс істейтін өнім",
      "status": "Тәуелсіз жоба · Сынақ кезеңінде",
      "description": "Кітаптар, мақалалар және субтитрлерді ағылшынша оқуға арналған жеке орта. Қазақша жедел аударма мен сөздерді мәнмәтінде қайталау бар.",
      "role": "Өнім дизайны және full-stack әзірлеу",
      "capabilities": [
        "EPUB, PDF және мәтін импорты",
        "Мақала импорты",
        "Markdown және субтитрлер",
        "Қазақша аударма",
        "Сөздік және ілгерілеу",
        "Құрылғыны қосу"
      ],
      "overview": "Mountain оқу, түсіну және қайталауды тыныш ортаға біріктіреді. Кітапты, мақаланы немесе субтитрді жүктеп, беттен шықпай сөзді зерттеуге және кейінге сақтауға болады.",
      "problem": "Бейтаныс сөзді іздеу зейінді бөледі. Бөлек сөздік пен карточка құралдары түсіну мен есте сақтаудың арасына артық қадам қосады.",
      "audience": "Ұзақ мәтіндер оқитын және сөздерді мәнмәтінде жеке, тыныш ортада үйренгісі келетін ағылшын тілі үйренушілері.",
      "constraints": [
        "Импортталған файлдардың құрылымы мен сапасы әртүрлі.",
        "Сөздік көмегі мәтінді көлегейлемеуі керек.",
        "Жеке кітапхана мен ілгерілеу құпиялықты мұқият қорғауды талап етеді."
      ],
      "responsibility": "Көппішімді импорт, оқу беті, аударма мен сөздік құралдары, жеке кітапханалар, құрылғыны қосу, тестілеу және жариялауды қамтитын өнім дизайны мен толық әзірлеуге жауап бердім.",
      "strategy": "Бір үздіксіз оқу циклін құру. Үлгі әңгіме мен қоғамдық игіліктегі кітаптар импортқа дейін өнімді түсіндіреді; сақтау параметрлері жеке кітапхананың жұмысын айқын етеді.",
      "journey": [
        "Импорттау",
        "Оқу",
        "Сөзді басу",
        "Түсіну",
        "Сақтау",
        "Қайталау"
      ],
      "decisions": [
        {
          "title": "Негізгі назар — мәтінде",
          "body": "Анықтамалар мәтінді алмастырмай, жанында көрсетіледі."
        },
        {
          "title": "Мәнмәтін есте сақтауға көмектеседі",
          "body": "Сақталған сөзбен бірге оны түсіндірген үзінді де қалады."
        },
        {
          "title": "Қысымсыз ілгерілеу",
          "body": "Бақылау ақпарат береді, артық ойындандыру қоспайды."
        }
      ],
      "alternatives": [
        "EPUB беттерін ендірудің орнына кітаптарды қауіпсіз HTML тарауларына айналдырамын: бұл сөздермен жұмыс пен таңдауды сенімді етеді.",
        "Кәдімгі тіркелу мен құпиясөздің орнына жеке кітапхананы құрылғылар арасында тасымалдайтын бірреттік код қолданылады.",
        "Оқу мен қайталау бір өнімде: оқырман сөздік пен карточка қолданбаларының арасында ауыспайды."
      ],
      "technical": "EPUB, PDF, TXT, Markdown, субтитр және мақалаларды қабылдау, оқу күйі, іздеу, сөздік жазбалары және құрылғыны бірреттік қосу ортақ контент моделімен байланыстырылған.",
      "accessibility": "Оқу параметрлері мәтін өлшемі мен орналасуын бейімдейді. Пернетақта қолжетімділігі, таңдау күйі және контраст ескерілген; импортталған контент пайдаланушының жеке кітапханасында қалады.",
      "validation": "Node тестілері қате мақала белгілеуін, қауіпсіз жүктеу шектеулерін, аккаунт жарыстарын, бірреттік кодты пайдалануды және схема миграциясын тексереді. Дерекқор жарыстары нақты уақытша SQLite файлымен тексеріледі.",
      "outcome": "EPUB, PDF, мәтін, субтитр және мақалаларға арналған жеке оқырман: қазақша мәнмәтіндік аударма, толықмәтінді іздеу, сөздік экспорты, аралық қайталау, оқу ілгерілеуі және тараулардың офлайн қолжетімділігі бар.",
      "result": "Сынақ кезеңінде. Оқу нәтижелері әлі өлшенген жоқ.",
      "learned": "Ең пайдалы көмек мәнмәтінде пайда болып, оқырманға мәтінге тез оралуға мүмкіндік береді.",
      "next": "Импорттың тұрақтылығын жақсарту, оқу параметрлерін кеңейту және сөздерді қайталауды ұзақ уақыт оқитын пайдаланушылармен тексеру.",
      "metrics": [
        "Импорттың 5 санаты",
        "Құрылғыны бірреттік кодпен қосу",
        "SQLite FTS5 іздеуі",
        "Үш карточкалы сөздік қайталауы"
      ],
      "architecture": [
        "EPUB / PDF / мәтін / мақала",
        "Тазартылған тараулар",
        "Оқырман және сөз индексі",
        "Аударма және сөздік",
        "Жеке кітапхана және офлайн кэш"
      ],
      "screens": [
        {
          "src": `${B}evidence/mountain-library.webp`,
          "alt": "Mountain private reading library",
          "label": "01 / Жеке кітапхана",
          "note": "Үлгіден бастауға, файл импорттауға немесе қоғамдық игіліктегі кітаптарды қарауға болады."
        },
        {
          "src": `${B}projects/mountain.webp`,
          "alt": "Mountain reading view with a contextual word translation",
          "label": "02 / Мәнмәтіндік көмек",
          "note": "Аударма, айтылым және сақтау бет мазмұнын алмастырмай көрсетіледі."
        }
      ]
    }
  },
  {
    "slug": "aielts",
    "name": "AIELTS",
    "year": "2026",
    "kind": "product",
    "featured": true,
    "url": "https://aielts-sigma.vercel.app/",
    "codeUrl": "https://github.com/aqinaq/aielts",
    "preview": `${B}evidence/aielts.webp`,
    "en": {
      "alt": "AIELTS bilingual speaking and writing practice interface",
      "label": "AI-assisted learning tool",
      "category": "AI · Language learning",
      "status": "Independent project · Updated prototype",
      "description": "A bilingual IELTS practice tool with speaking, writing and study modes, giving criterion-level AI feedback to Kazakh-speaking learners.",
      "role": "Product design, AI integration and frontend development",
      "capabilities": [
        "Speech input",
        "Writing analysis",
        "Ready-made tasks",
        "Study mode",
        "Estimated practice band",
        "Kazakh & English"
      ],
      "overview": "AIELTS helps Kazakh-speaking learners practice from their own prompt or a ready-made task, then understand stronger speaking and writing responses through criterion-level feedback and concrete corrections.",
      "problem": "Generic scores say little about what to change. Learners need feedback they can understand, trace to their response and turn into the next practice step.",
      "audience": "Kazakh-speaking IELTS learners who want more detailed practice feedback between lessons or independent study sessions.",
      "constraints": [
        "AI feedback is fallible and must not be framed as an official assessment.",
        "Audio and written responses are sensitive learning data.",
        "Feedback needs to be specific without becoming cognitively overwhelming."
      ],
      "strategy": "Frame every output as practice guidance. Pair an estimated practice band with criterion-level explanation, corrections and a study path that turns feedback into the next action.",
      "journey": [
        "Choose task",
        "Respond",
        "Analyse",
        "Review criteria",
        "Apply correction"
      ],
      "decisions": [
        {
          "title": "Honest scoring language",
          "body": "The interface says “estimated practice band,” never “official IELTS score.”"
        },
        {
          "title": "Criteria before verdict",
          "body": "Feedback explains fluency, vocabulary, grammar and task response separately."
        },
        {
          "title": "Localized guidance",
          "body": "Kazakh-language context lowers the barrier to understanding nuanced feedback."
        }
      ],
      "technical": "The frontend orchestrates editable speech transcription, writing input, ready-made prompts, structured AI analysis, bilingual feedback and study states. Outputs are shaped into predictable criteria rather than displayed as raw model text.",
      "accessibility": "Speaking practice needs text alternatives and clear recording state. A production path should minimize audio retention, state data use plainly and let learners remove their attempts.",
      "result": "Prototype. The estimated practice band is not an official IELTS result, and accuracy has not been independently validated.",
      "learned": "Responsible AI product design is as much about limits and language as it is about model capability.",
      "next": "Validate feedback clarity with learners, strengthen uncertainty cues and add transparent retention controls.",
      "typeLabel": "Experimental product",
      "responsibility": "I owned the bilingual product UX, speech and writing workflows, structured model outputs and responsible scoring language.",
      "alternatives": [
        "I use estimated practice band and criterion-level explanations instead of presenting model output as an official IELTS score."
      ],
      "validation": "The prototype verifies the speaking, writing and study flows. AI feedback has not been independently validated against official IELTS assessment.",
      "outcome": "A working responsible-AI prototype that turns a model response into bounded, criterion-level practice guidance.",
      "metrics": [
        "Speaking and writing modes",
        "Kazakh and English",
        "Criterion-level feedback"
      ],
      "screens": [
        {
          "src": `${B}evidence/aielts.webp`,
          "alt": "AIELTS estimated practice band interface",
          "label": "01 / Bounded feedback",
          "note": "The interface explains criteria and limitations before the learner acts on a score."
        }
      ]
    },
    "kk": {
      "label": "ЖИ көмегімен оқу құралы",
      "category": "ЖИ · Тіл үйрену",
      "typeLabel": "Эксперименттік өнім",
      "status": "Тәуелсіз жоба · Жаңартылған прототип",
      "description": "Қазақтілді үйренушілерге сөйлеу, жазу және оқу режимдері арқылы әр бағалау өлшемі бойынша ЖИ кері байланысын беретін екітілді IELTS құралы.",
      "role": "Өнім дизайны, ЖИ интеграциясы және frontend әзірлеу",
      "capabilities": [
        "Дауыспен енгізу",
        "Жазбаны талдау",
        "Дайын тапсырмалар",
        "Оқу режимі",
        "Жаттығудың болжамды балы",
        "Қазақша және ағылшынша"
      ],
      "overview": "Үйренуші өз сұрағымен не дайын тапсырмамен жаттығып, өлшемдерге бөлінген кері байланыс пен нақты түзетулер арқылы сөйлеу және жазу жауаптарын жақсартады.",
      "problem": "Жалпы балл нені өзгерту керегін түсіндірмейді. Үйренушіге жауабымен байланысты және келесі қадамға айналатын кері байланыс қажет.",
      "audience": "Сабақтар арасында немесе өздігінен дайындалғанда егжей-тегжейлі кері байланыс іздейтін қазақтілді IELTS үйренушілері.",
      "constraints": [
        "ЖИ қателесуі мүмкін; оның жауабы ресми бағалау ретінде берілмеуі тиіс.",
        "Аудио және жазбаша жауаптар — сезімтал оқу деректері.",
        "Кері байланыс нақты әрі түсінікті болуы керек."
      ],
      "responsibility": "Екітілді UX, сөйлеу және жазу ағындары, құрылымдалған модель жауаптары және бағалаудың жауапты тұжырымдарына жауап бердім.",
      "strategy": "Әр нәтижені жаттығуға арналған нұсқаулық ретінде көрсету. Болжамды баллды өлшемдер бойынша түсіндіру, түзету және келесі әрекетке жетелейтін оқу жолымен байланыстыру.",
      "journey": [
        "Тапсырма таңдау",
        "Жауап беру",
        "Талдау",
        "Өлшемдерді қарау",
        "Түзетуді қолдану"
      ],
      "decisions": [
        {
          "title": "Бағаны дәл атау",
          "body": "«Ресми IELTS балы» емес, «жаттығудың болжамды балы» деп көрсетіледі."
        },
        {
          "title": "Үкімнен бұрын өлшемдер",
          "body": "Сөйлеу еркіндігі, сөздік, грамматика және тапсырмаға жауап бөлек түсіндіріледі."
        },
        {
          "title": "Қазақша нұсқаулық",
          "body": "Қазақ тіліндегі мәнмәтін күрделі кері байланысты түсінуді жеңілдетеді."
        }
      ],
      "alternatives": [
        "Модель жауабын ресми IELTS балы деп көрсетудің орнына болжамды жаттығу балы мен өлшемдерге бөлінген түсіндірме қолданылады."
      ],
      "technical": "Frontend түзетуге болатын сөйлеу транскрипциясын, жазба енгізуді, дайын тапсырмаларды, құрылымдалған ЖИ талдауын, екітілді кері байланысты және оқу күйлерін басқарады. Модель мәтіні алдын ала анықталған өлшемдерге бөлінеді.",
      "accessibility": "Сөйлеу жаттығуында мәтіндік балама және анық жазу күйі қажет. Өндірістік нұсқада аудионы сақтау азайтылып, дерек қолданылуы түсіндіріліп, жауаптарды жою мүмкіндігі берілуі тиіс.",
      "validation": "Прототипте сөйлеу, жазу және оқу жолдары тексеріледі. ЖИ кері байланысы ресми IELTS бағалауымен тәуелсіз салыстырылып тексерілмеген.",
      "outcome": "Модель жауабын шектері айқын, өлшемдерге бөлінген жаттығу нұсқаулығына айналдыратын жауапты ЖИ прототипі.",
      "result": "Прототип. Жаттығудың болжамды балы ресми IELTS нәтижесі емес; дәлдігі тәуелсіз расталмаған.",
      "learned": "Жауапты ЖИ дизайнында модель мүмкіндігінен бөлек, шектеулер мен олардың қалай жеткізілетіні маңызды.",
      "next": "Кері байланыстың түсініктілігін үйренушілермен тексеру, белгісіздік белгілерін күшейту және дерек сақтау параметрлерін қосу.",
      "metrics": [
        "Сөйлеу және жазу режимдері",
        "Қазақша және ағылшынша",
        "Өлшемдер бойынша кері байланыс"
      ],
      "screens": [
        {
          "src": `${B}evidence/aielts.webp`,
          "alt": "AIELTS estimated practice band interface",
          "label": "01 / Шегі айқын кері байланыс",
          "note": "Үйренуші баллға сүйеніп әрекет етпес бұрын өлшемдер мен шектеулер түсіндіріледі."
        }
      ]
    }
  },
  {
    "slug": "dos-optics",
    "name": "DOS Optics",
    "year": "2026",
    "kind": "concept",
    "featured": true,
    "url": "https://dosoptics.vercel.app/",
    "codeUrl": "https://github.com/aqinaq",
    "preview": `${B}evidence/dos-optics.webp`,
    "en": {
      "alt": "DOS Optics multilingual eyewear catalog concept",
      "label": "Independent concept",
      "category": "Commerce · Retail experience",
      "status": "Proposal declined · Independent concept",
      "description": "A multilingual retail concept for a Kazakhstan eyewear brand, joining a 3D catalog, salon discovery and vision-check booking in one experience.",
      "role": "Product strategy, art direction, UX/UI design and frontend development",
      "capabilities": [
        "Responsive design",
        "3D product catalog",
        "Kazakh, Russian & English",
        "Appointment flow",
        "Account & cart prototype"
      ],
      "overview": "DOS Optics reframes an eyewear site as a connected customer journey: discover a frame, find a nearby salon, and book a vision check without losing context.",
      "problem": "Retail discovery, location information and appointment booking often live in separate journeys. The concept brings them into one coherent path.",
      "audience": "Kazakhstan customers comparing frames online and deciding when and where to visit a physical salon.",
      "constraints": [
        "The work is an independent proposal, not a commissioned client project.",
        "It needed to represent a seven-city footprint without overwhelming the main journey.",
        "The experience is designed Kazakh-first, with room for additional locales."
      ],
      "strategy": "Use products as the entry point, then surface practical next steps at moments of intent. Store discovery and appointment booking behave as parts of the shopping experience, rather than utility pages hidden in navigation.",
      "journey": [
        "Discover",
        "Compare",
        "Find a salon",
        "Book a check",
        "Visit"
      ],
      "decisions": [
        {
          "title": "Product-first navigation",
          "body": "Frames remain visually dominant while filters and categories stay compact."
        },
        {
          "title": "Local presence",
          "body": "A seven-city directory makes proximity and availability easy to understand."
        },
        {
          "title": "A clear handoff",
          "body": "Appointment prompts appear when a customer has enough context to act."
        }
      ],
      "technical": "A responsive, three-language frontend prototype with reusable catalog data, 3D product presentation, filtering, product detail, cart and account states, a seven-city salon directory and a privacy-aware appointment flow.",
      "accessibility": "The direction prioritizes keyboard-reachable controls, visible focus, legible product detail and motion that can be reduced. A production version would validate localized labels and booking consent with users.",
      "result": "DOS Optics declined the proposal. The prototype remains an independent portfolio concept with catalog, lens guide, salon, booking, account and cart journeys. Business results have not been measured; the concept is not an official DOS website.",
      "learned": "A retail experience becomes more useful when digital discovery acknowledges the physical decision that follows it.",
      "next": "Test frame comparison and booking with customers, then integrate live catalog and location data.",
      "typeLabel": "Independent concept",
      "responsibility": "I independently created the product strategy, art direction, responsive UX, multilingual information architecture and frontend prototype.",
      "alternatives": [
        "I connected product discovery to salon and booking actions instead of treating them as unrelated utility pages."
      ],
      "validation": "The prototype verifies responsive catalog, localization, filtering, salon discovery, cart, account and appointment states. It is not an official DOS Optics product and has no claimed business results.",
      "outcome": "The proposal was declined by DOS Optics. Retained as an independent portfolio concept demonstrating a multilingual retail journey across digital discovery and physical service.",
      "metrics": [
        "3 interface languages",
        "7-city salon directory",
        "Responsive catalog and booking"
      ],
      "screens": [
        {
          "src": `${B}evidence/dos-optics.webp`,
          "alt": "DOS Optics product catalog concept",
          "label": "01 / Retail journey",
          "note": "Product discovery leads toward a nearby salon and vision-check booking."
        }
      ]
    },
    "kk": {
      "label": "Тәуелсіз тұжырымдама",
      "category": "Сауда · Бөлшек сауда тәжірибесі",
      "typeLabel": "Тәуелсіз тұжырымдама",
      "status": "Ұсыныс қабылданбады · Тәуелсіз тұжырымдама",
      "description": "Қазақстандық көзілдірік брендіне арналған көптілді сауда тұжырымдамасы: 3D каталог, салон іздеу және көруді тексеруге жазылу бір жолға біріктірілген.",
      "role": "Өнім стратегиясы, арт-дирекшн, UX/UI және frontend әзірлеу",
      "capabilities": [
        "Бейімделетін дизайн",
        "3D өнім каталогы",
        "Қазақша, орысша және ағылшынша",
        "Қабылдауға жазылу",
        "Аккаунт пен себет прототипі"
      ],
      "overview": "DOS Optics жақтауды таңдаудан жақын салонды іздеп, көруді тексеруге жазылуға дейінгі жолды бір мәнмәтінде сақтайды.",
      "problem": "Өнімді таңдау, мекенжайды табу және қабылдауға жазылу жиі бөлек жүреді. Тұжырымдама оларды бір жолға біріктіреді.",
      "audience": "Жақтауларды онлайн салыстырып, салонға қашан және қайда баруды шешетін Қазақстан тұрғындары.",
      "constraints": [
        "Бұл тапсырыспен жасалған клиенттік жоба емес, тәуелсіз ұсыныс.",
        "Жеті қаладағы салондарды негізгі жолды ауырлатпай көрсету керек.",
        "Тәжірибе алдымен қазақ тілінде жобаланған, қосымша тілдерге орын бар."
      ],
      "responsibility": "Өнім стратегиясын, арт-дирекшнді, бейімделетін UX-ті, көптілді ақпарат құрылымын және frontend прототипін өз бетімше жасадым.",
      "strategy": "Өнімді бастапқы нүкте етіп, әрекетке дайын сәтте келесі пайдалы қадамды ұсыну. Салон іздеу мен жазылу сауда тәжірибесінің бөлігі болады.",
      "journey": [
        "Танысу",
        "Салыстыру",
        "Салон табу",
        "Тексеруге жазылу",
        "Бару"
      ],
      "decisions": [
        {
          "title": "Өнімге бағытталған навигация",
          "body": "Жақтаулар басты назарда, сүзгілер мен санаттар ықшам."
        },
        {
          "title": "Жергілікті қолжетімділік",
          "body": "Жеті қаланың анықтамалығы жақындық пен қолжетімділікті түсіндіреді."
        },
        {
          "title": "Анық келесі қадам",
          "body": "Клиентте жеткілікті ақпарат болғанда жазылу ұсынылады."
        }
      ],
      "alternatives": [
        "Өнімді зерттеуді салон мен жазылу әрекеттеріне тікелей байланыстырдым."
      ],
      "technical": "Үштілді бейімделетін frontend прототипі: ортақ каталог деректері, 3D таныстыру, сүзгі, өнім беті, себет, аккаунт, жеті қаланың салон анықтамалығы және құпиялықты ескеретін жазылу ағыны.",
      "accessibility": "Пернетақтадан қолжетімді басқару, көрінетін фокус, оқылатын сипаттамалар және қозғалысты азайту ескерілген. Өндірістік нұсқада аударылған белгілер мен жазылу келісімін пайдаланушылармен тексеру керек.",
      "validation": "Прототипте бейімделетін каталог, тілдер, сүзгілер, салон іздеу, себет, аккаунт және жазылу күйлері тексеріледі. Бұл DOS Optics ресми өнімі емес; бизнес нәтижелері мәлімделмейді.",
      "outcome": "DOS Optics ұсынысты қабылдамады. Жоба цифрлық таңдау мен физикалық қызметті біріктіретін тәуелсіз портфолио тұжырымдамасы ретінде сақталды.",
      "result": "Ұсыныс қабылданбады. Каталог, линза нұсқаулығы, салон, жазылу, аккаунт және себет жолдары бар тәуелсіз прототип сақталды. Бизнес нәтижелері өлшенбеген; бұл DOS ресми сайты емес.",
      "learned": "Цифрлық таңдау келесі физикалық шешімді ескергенде сауда тәжірибесі пайдалырақ болады.",
      "next": "Клиенттермен жақтау салыстыруды және жазылуды тексеріп, нақты каталог пен мекенжай деректерін қосу.",
      "metrics": [
        "3 интерфейс тілі",
        "7 қаладағы салондар",
        "Бейімделетін каталог пен жазылу"
      ],
      "screens": [
        {
          "src": `${B}evidence/dos-optics.webp`,
          "alt": "DOS Optics product catalog concept",
          "label": "01 / Сауда жолы",
          "note": "Өнімді зерттеу жақын салон мен көруді тексеруге жазылуға жетелейді."
        }
      ]
    }
  },
  {
    "slug": "tesokeu",
    "name": "Tesokeu",
    "year": "2026",
    "kind": "product",
    "featured": false,
    "url": "https://tesokeu.vercel.app/",
    "preview": `${B}evidence/tesokeu.webp`,
    "en": {
      "alt": "Tesokeu focus reader homepage",
      "category": "Reading · Focus tool",
      "typeLabel": "Working product",
      "problem": "Long texts are easy to abandon when attention drifts and there is no calm way to keep pace and position.",
      "audience": "Readers who want a focused, one-word-at-a-time reading mode for books, articles and pasted text.",
      "constraints": [
        "The product does not claim to increase reading speed.",
        "Books and progress stay in the browser unless the reader opts in to device sync.",
        "The import server extracts text without keeping uploaded files."
      ],
      "journey": [
        "Add a read",
        "Choose a pace",
        "Read word by word",
        "Bookmark",
        "Review insights"
      ],
      "metrics": [
        "100–900 WPM",
        "PDF · EPUB · TXT · links",
        "Opt-in device sync"
      ],
      "accessibility": "Keyboard shortcuts control playback, skipping and speed. Themes, word size and punctuation pauses let readers tune comfort.",
      "next": "Test it as an optional focus mode inside Mountain, including 200% zoom and reduced motion.",
      "role": "Product design and full-stack development",
      "responsibility": "Product design and full-stack development",
      "status": "Independent project · Live product",
      "description": "A calm focus reader that shows one word at a time, with a personal bookshelf, adjustable pace, bookmarks and reading insights.",
      "overview": "A calm focus reader that shows one word at a time, with a personal bookshelf, adjustable pace, bookmarks and reading insights.",
      "strategy": "Separate reading, the bookshelf and insights so each page has one job. Progress saves automatically, so a reader always returns to the exact word.",
      "decisions": [
        {
          "title": "Pace, not speed claims",
          "body": "Readers choose a comfortable 100–900 WPM pace; the product never promises faster reading."
        },
        {
          "title": "Private by default",
          "body": "Books, bookmarks and activity live in local storage; optional sync uses a single-use pairing code that expires in 10 minutes."
        }
      ],
      "capabilities": [
        "JavaScript",
        "Python server",
        "PDF & EPUB import",
        "Article extraction",
        "Device sync",
        "Automated tests"
      ],
      "technical": "JavaScript / Python / PDF & EPUB extraction / Upstash Redis sync / localStorage",
      "validation": "Import, sync and reader regression tests cover the core flows. Reading outcomes have not been measured.",
      "outcome": "A live reader with a bookshelf, file and article import, bookmarks, a seven-day activity chart, a weekly goal and JSON backup.",
      "result": "A live reader with a bookshelf, file and article import, bookmarks, a seven-day activity chart, a weekly goal and JSON backup.",
      "screens": [
        {
          "src": `${B}evidence/tesokeu.webp`,
          "alt": "Tesokeu homepage with focus-mode preview",
          "label": "01 / Product overview",
          "note": "One word, one place, your pace — reader, bookshelf and insights each have one clear job."
        }
      ]
    },
    "kk": {
      "alt": "Tesokeu зейінмен оқу құралының басты беті",
      "category": "Оқу · Зейін құралы",
      "typeLabel": "Жұмыс істейтін өнім",
      "problem": "Зейін бөлінгенде ұзын мәтінді тастап кету оңай, ал қарқын мен оқыған жерді сабырлы сақтайтын тәсіл жоқ.",
      "audience": "Кітапты, мақаланы және қойылған мәтінді бір-бір сөзден, зейін қойып оқығысы келетін оқырмандар.",
      "constraints": [
        "Өнім оқу жылдамдығын арттырамын деп уәде бермейді.",
        "Оқырман құрылғы синхрондауын өзі қоспаса, кітаптар мен прогресс браузерде қалады.",
        "Импорт сервері мәтінді алады, бірақ жүктелген файлдарды сақтамайды."
      ],
      "journey": [
        "Мәтін қосу",
        "Қарқынды таңдау",
        "Сөзбе-сөз оқу",
        "Бетбелгі қою",
        "Қорытындыны қарау"
      ],
      "metrics": [
        "Минутына 100–900 сөз",
        "PDF · EPUB · TXT · сілтемелер",
        "Қалауымен құрылғы синхрондау"
      ],
      "accessibility": "Ойнатуды, өткізіп жіберуді және жылдамдықты пернетақта тіркесімдері басқарады. Тақырыптар, сөз өлшемі және тыныс белгілеріндегі кідірістер оқуды ыңғайлы етіп баптауға мүмкіндік береді.",
      "next": "Оны Mountain ішінде қосымша зейін режимі ретінде тексеру, оның ішінде 200% үлкейту мен қозғалысты азайту.",
      "role": "Өнім дизайны және full-stack әзірлеу",
      "responsibility": "Өнім дизайны және full-stack әзірлеу",
      "status": "Тәуелсіз жоба · Қолжетімді өнім",
      "description": "Мәтінді бір-бір сөзден көрсететін сабырлы оқу құралы: жеке кітап сөресі, бапталатын қарқын, бетбелгілер және оқу қорытындылары бар.",
      "overview": "Мәтінді бір-бір сөзден көрсететін сабырлы оқу құралы: жеке кітап сөресі, бапталатын қарқын, бетбелгілер және оқу қорытындылары бар.",
      "strategy": "Оқу, кітап сөресі және қорытындылар бөлек тұрады, әр беттің бір ғана міндеті бар. Прогресс автоматты сақталады, сондықтан оқырман әрдайым тоқтаған сөзіне оралады.",
      "decisions": [
        {
          "title": "Жылдамдық уәдесі емес, қарқын",
          "body": "Оқырман минутына 100–900 сөз аралығында өзіне ыңғайлы қарқынды таңдайды; өнім тезірек оқуды уәде етпейді."
        },
        {
          "title": "Әдепкіде жеке",
          "body": "Кітаптар, бетбелгілер және белсенділік жергілікті жадта сақталады; қосымша синхрондау 10 минутта мерзімі бітетін бір реттік жұптау кодын қолданады."
        }
      ],
      "capabilities": [
        "JavaScript",
        "Python сервері",
        "PDF және EPUB импорты",
        "Мақаладан мәтін алу",
        "Құрылғы синхрондау",
        "Автоматты тестілер"
      ],
      "technical": "JavaScript / Python / PDF және EPUB мәтінін алу / Upstash Redis синхрондау / localStorage",
      "validation": "Импорт, синхрондау және оқу құралының регрессиялық тестілері негізгі жолдарды қамтиды. Оқу нәтижелері өлшенбеген.",
      "outcome": "Кітап сөресі, файл мен мақала импорты, бетбелгілер, жеті күндік белсенділік графигі, апталық мақсат және JSON сақтық көшірмесі бар жұмыс істеп тұрған оқу құралы.",
      "result": "Кітап сөресі, файл мен мақала импорты, бетбелгілер, жеті күндік белсенділік графигі, апталық мақсат және JSON сақтық көшірмесі бар жұмыс істеп тұрған оқу құралы.",
      "screens": [
        {
          "src": `${B}evidence/tesokeu.webp`,
          "alt": "Зейін режимі көрсетілген Tesokeu басты беті",
          "label": "01 / Өнімге шолу",
          "note": "Бір сөз, бір орын, өз қарқының — оқу, кітап сөресі және қорытындылардың әрқайсысының бір айқын міндеті бар."
        }
      ]
    }
  },
  {
    "slug": "99-esim",
    "name": "99 есім",
    "year": "2026",
    "kind": "product",
    "featured": false,
    "url": "https://aqinaq.github.io/99-esim/",
    "preview": `${B}evidence/99-esim.webp`,
    "en": {
      "alt": "99 есім app listing the names of Allah",
      "category": "Faith · Daily practice PWA",
      "typeLabel": "Working product",
      "problem": "Learning the 99 names of Allah, their meanings and recommended dhikr usually means switching between a book, a counter and memory.",
      "audience": "Kazakh-speaking Muslims who want to learn the names and keep a daily dhikr habit on their phone.",
      "constraints": [
        "Content is sourced from a single published Kazakh book and cited.",
        "All personal data stays on the phone.",
        "It must work offline and install to the home screen."
      ],
      "journey": [
        "Find a name",
        "Read its meaning",
        "Start a counter",
        "Build a daily plan",
        "Memorize"
      ],
      "metrics": [
        "99 names",
        "Offline PWA",
        "Data stays on device"
      ],
      "accessibility": "Light and dark themes, Latin transliteration beside Arabic script, and large tap targets for the full-screen tasbih counter.",
      "next": "Gather feedback from daily users on the plan, reminders and memorization modes.",
      "role": "Product design, content engineering and frontend development",
      "responsibility": "Product design, content engineering and frontend development",
      "status": "Independent project · Live PWA",
      "description": "A Kazakh-language PWA for the 99 names of Allah: Arabic script, meanings and virtues, dhikr counters and a daily habit tracker.",
      "overview": "A Kazakh-language PWA for the 99 names of Allah: Arabic script, meanings and virtues, dhikr counters and a daily habit tracker.",
      "strategy": "Turn a printed book into structured data, then connect reading, counting and memorizing in one calm daily loop.",
      "decisions": [
        {
          "title": "From book to data",
          "body": "Python tools turn transcribed book pages into structured data with Arabic script, counts and categories."
        },
        {
          "title": "A habit, not a list",
          "body": "Counters match the book’s recommended numbers, with a daily plan, calendar reminders, a monthly activity calendar and achievements."
        }
      ],
      "capabilities": [
        "Vanilla JavaScript",
        "PWA & offline",
        "Python data tools",
        "Hijri calendar",
        "Flashcards & tests",
        "Share as image"
      ],
      "technical": "Vanilla JavaScript / Service worker / Web manifest / Python content pipeline",
      "validation": "Content is traced to the source book page by page. Usage outcomes have not been measured.",
      "outcome": "A live installable app with search, favourites, dhikr collections, full-screen tasbih, flashcards, name of the day, notes and backup.",
      "result": "A live installable app with search, favourites, dhikr collections, full-screen tasbih, flashcards, name of the day, notes and backup.",
      "screens": [
        {
          "src": `${B}evidence/99-esim.webp`,
          "alt": "99 есім names list with name of the day",
          "label": "01 / Names and daily practice",
          "note": "Search, name of the day and the full list of 99 names with Arabic script and meaning."
        }
      ]
    },
    "kk": {
      "alt": "Алланың есімдері тізімі көрсетілген 99 есім қолданбасы",
      "category": "Дін · Күнделікті амалға арналған PWA",
      "typeLabel": "Жұмыс істейтін өнім",
      "problem": "Алланың 99 есімін, олардың мағынасын және ұсынылған зікірлерді үйрену үшін әдетте кітап, санағыш және жад арасында ауысып отыруға тура келеді.",
      "audience": "Есімдерді үйреніп, телефонда күнделікті зікір әдетін қалыптастырғысы келетін қазақтілді мұсылмандар.",
      "constraints": [
        "Мазмұн жарияланған бір қазақ кітабынан алынған және дереккөзі көрсетілген.",
        "Барлық жеке дерек телефонда қалады.",
        "Қолданба офлайн жұмыс істеп, басты экранға орнатылуы керек."
      ],
      "journey": [
        "Есімді табу",
        "Мағынасын оқу",
        "Санағышты қосу",
        "Күнделікті жоспар құру",
        "Жаттау"
      ],
      "metrics": [
        "99 есім",
        "Офлайн PWA",
        "Деректер құрылғыда қалады"
      ],
      "accessibility": "Ашық және қараңғы тақырыптар, араб жазуының қасында латын транслитерациясы, толық экранды тәспі санағышында үлкен басу аймақтары бар.",
      "next": "Күнделікті пайдаланушылардан жоспар, еске салғыштар және жаттау режимдері туралы пікір жинау.",
      "role": "Өнім дизайны, мазмұн инженериясы және frontend әзірлеу",
      "responsibility": "Өнім дизайны, мазмұн инженериясы және frontend әзірлеу",
      "status": "Тәуелсіз жоба · Қолжетімді PWA",
      "description": "Алланың 99 есіміне арналған қазақ тіліндегі PWA: араб жазуы, мағынасы мен фазилеті, зікір санағыштары және күнделікті әдет трекері.",
      "overview": "Алланың 99 есіміне арналған қазақ тіліндегі PWA: араб жазуы, мағынасы мен фазилеті, зікір санағыштары және күнделікті әдет трекері.",
      "strategy": "Басылған кітапты құрылымдалған деректерге айналдырып, оқу, санау және жаттауды бір сабырлы күнделікті циклге біріктіру.",
      "decisions": [
        {
          "title": "Кітаптан деректерге",
          "body": "Python құралдары кітаптың теріп алынған беттерін араб жазуы, сандары және санаттары бар құрылымдалған деректерге айналдырады."
        },
        {
          "title": "Тізім емес, әдет",
          "body": "Санағыштар кітапта ұсынылған сандарға сәйкес келеді; күнделікті жоспар, күнтізбелік еске салғыштар, айлық белсенділік күнтізбесі және жетістіктер бар."
        }
      ],
      "capabilities": [
        "Vanilla JavaScript",
        "PWA және офлайн",
        "Python дерек құралдары",
        "Хижри күнтізбесі",
        "Карточкалар мен тестілер",
        "Сурет ретінде бөлісу"
      ],
      "technical": "Vanilla JavaScript / Service worker / Web manifest / Python мазмұн конвейері",
      "validation": "Мазмұн дереккөз кітаппен бетпе-бет салыстырылған. Қолданылу нәтижелері өлшенбеген.",
      "outcome": "Іздеу, таңдаулылар, зікір жинақтары, толық экранды тәспі, карточкалар, күн есімі, жазбалар және сақтық көшірмесі бар, орнатуға болатын жұмыс істеп тұрған қолданба.",
      "result": "Іздеу, таңдаулылар, зікір жинақтары, толық экранды тәспі, карточкалар, күн есімі, жазбалар және сақтық көшірмесі бар, орнатуға болатын жұмыс істеп тұрған қолданба.",
      "screens": [
        {
          "src": `${B}evidence/99-esim.webp`,
          "alt": "Күн есімі көрсетілген 99 есім тізімі",
          "label": "01 / Есімдер және күнделікті амал",
          "note": "Іздеу, күн есімі және араб жазуы мен мағынасы берілген 99 есімнің толық тізімі."
        }
      ]
    }
  },
  {
    "slug": "akanki",
    "name": "Akanki",
    "year": "2026",
    "kind": "product",
    "featured": false,
    "url": "https://akanki.vercel.app/",
    "preview": `${B}evidence/akanki.webp`,
    "en": {
      "alt": "Akanki product overview",
      "category": "Learning · Flashcards & quizzes",
      "typeLabel": "Working product",
      "problem": "Study materials, flashcards and self-check questions can become disconnected from a regular review habit.",
      "audience": "Independent learners turning study files and lecture notes into regular practice.",
      "constraints": [
        "Decks and progress stay on the user’s device.",
        "PDF extraction happens in the browser without uploading study files."
      ],
      "journey": [
        "Create or import",
        "Organize a deck",
        "Review",
        "Rate recall",
        "Take a quiz"
      ],
      "metrics": [
        "4 review ratings",
        "Browser-side PDF extraction",
        "Local study data"
      ],
      "accessibility": "Responsive study interfaces support creation and review across screen sizes. PDF extraction does not upload study files.",
      "next": "Evaluate import clarity and review usability with learners using their own materials.",
      "role": "Product design and frontend development",
      "responsibility": "Product design and frontend development",
      "status": "Independent browser app with four-rating review, multiple-choice quizzes and lecture-learning guides.",
      "description": "A free flashcard and quiz app for creating decks, importing materials and returning to spaced review.",
      "overview": "A free flashcard and quiz app for creating decks, importing materials and returning to spaced review.",
      "strategy": "Cards, scenario questions and text imports become searchable decks and quizzes. Decks and progress stay in the browser; PDF extraction does not upload study files.",
      "decisions": [
        {
          "title": "Flexible study input",
          "body": "Cards, scenario questions and text imports become searchable decks and quizzes."
        },
        {
          "title": "Private by default",
          "body": "Decks and progress stay in the browser; PDF extraction does not upload study files."
        }
      ],
      "capabilities": [
        "JavaScript",
        "localStorage",
        "Spaced repetition",
        "PDF.js",
        "File imports"
      ],
      "technical": "JavaScript / localStorage / Spaced repetition / PDF.js / File imports",
      "validation": "The documented project scope covers JavaScript / localStorage / Spaced repetition / PDF.js / File imports. User and business outcomes have not been measured.",
      "outcome": "Independent browser app with four-rating review, multiple-choice quizzes and lecture-learning guides.",
      "result": "Independent browser app with four-rating review, multiple-choice quizzes and lecture-learning guides.",
      "screens": [
        {
          "src": `${B}evidence/akanki.webp`,
          "alt": "Akanki product overview",
          "label": "01 / Product overview",
          "note": "A free flashcard and quiz app for creating decks, importing materials and returning to spaced review."
        }
      ]
    },
    "kk": {
      "alt": "Akanki өніміне шолу",
      "category": "Оқу · Карточкалар мен тестілер",
      "typeLabel": "Жұмыс істейтін өнім",
      "problem": "Оқу материалдары, карточкалар және өзін-өзі тексеру сұрақтары тұрақты қайталау әдетінен ажырап қалуы мүмкін.",
      "audience": "Оқу файлдары мен дәріс жазбаларын тұрақты жаттығуға айналдыратын өздігінен оқитындар.",
      "constraints": [
        "Колодалар мен прогресс пайдаланушының құрылғысында қалады.",
        "PDF мәтіні оқу файлдарын жүктемей, браузердің өзінде алынады."
      ],
      "journey": [
        "Жасау немесе импорттау",
        "Колоданы реттеу",
        "Қайталау",
        "Есте сақтауды бағалау",
        "Тест тапсыру"
      ],
      "metrics": [
        "Қайталаудың 4 бағасы",
        "PDF мәтіні браузерде алынады",
        "Оқу деректері құрылғыда"
      ],
      "accessibility": "Бейімделетін интерфейстер кез келген экран өлшемінде карточка жасауға және қайталауға мүмкіндік береді. PDF мәтінін алу оқу файлдарын жүктемейді.",
      "next": "Импорттың түсініктілігі мен қайталаудың ыңғайлылығын үйренушілермен олардың өз материалдары арқылы тексеру.",
      "role": "Өнім дизайны және frontend әзірлеу",
      "responsibility": "Өнім дизайны және frontend әзірлеу",
      "status": "Төрт бағалы қайталауы, бірнеше нұсқалы тестілері және дәріспен оқу нұсқаулықтары бар тәуелсіз браузер қолданбасы.",
      "description": "Колода жасауға, материал импорттауға және аралықпен қайталауға арналған тегін карточка және тест қолданбасы.",
      "overview": "Колода жасауға, материал импорттауға және аралықпен қайталауға арналған тегін карточка және тест қолданбасы.",
      "strategy": "Карточкалар, жағдаяттық сұрақтар және мәтін импорты іздеуге болатын колодалар мен тестілерге айналады. Колодалар мен прогресс браузерде қалады; PDF мәтінін алу оқу файлдарын жүктемейді.",
      "decisions": [
        {
          "title": "Икемді енгізу",
          "body": "Карточкалар, жағдаяттық сұрақтар және мәтін импорты іздеуге болатын колодалар мен тестілерге айналады."
        },
        {
          "title": "Әдепкіде жеке",
          "body": "Колодалар мен прогресс браузерде қалады; PDF мәтінін алу оқу файлдарын жүктемейді."
        }
      ],
      "capabilities": [
        "JavaScript",
        "localStorage",
        "Аралықпен қайталау",
        "PDF.js",
        "Файл импорты"
      ],
      "technical": "JavaScript / localStorage / Аралықпен қайталау / PDF.js / Файл импорты",
      "validation": "Құжатталған жоба аясы: JavaScript / localStorage / аралықпен қайталау / PDF.js / файл импорты. Пайдаланушы және бизнес нәтижелері өлшенбеген.",
      "outcome": "Төрт бағалы қайталауы, бірнеше нұсқалы тестілері және дәріспен оқу нұсқаулықтары бар тәуелсіз браузер қолданбасы.",
      "result": "Төрт бағалы қайталауы, бірнеше нұсқалы тестілері және дәріспен оқу нұсқаулықтары бар тәуелсіз браузер қолданбасы.",
      "screens": [
        {
          "src": `${B}evidence/akanki.webp`,
          "alt": "Akanki өніміне шолу",
          "label": "01 / Өнімге шолу",
          "note": "Колода жасауға, материал импорттауға және аралықпен қайталауға арналған тегін карточка және тест қолданбасы."
        }
      ]
    }
  },
  {
    "slug": "joryq",
    "name": "JORYQ Travel",
    "year": "2026",
    "kind": "concept",
    "featured": false,
    "url": "https://joryq.vercel.app/",
    "preview": `${B}evidence/joryq.webp`,
    "en": {
      "alt": "JORYQ Travel product overview",
      "category": "Travel · Interactive experience",
      "typeLabel": "Portfolio demo",
      "problem": "Destination inspiration needs practical route and programme information so visitors can compare options.",
      "audience": "Kazakh- and Russian-speaking visitors exploring travel experiences in Kazakhstan.",
      "constraints": [
        "Itineraries and prices are illustrative.",
        "Enquiries do not create real bookings.",
        "Ambience is opt-in and interactions support reduced motion."
      ],
      "journey": [
        "Discover",
        "Filter tours",
        "Explore a route",
        "Compare",
        "Try a demo enquiry"
      ],
      "metrics": [
        "6 tour pages",
        "2-tour comparison",
        "Kazakh & Russian"
      ],
      "accessibility": "Accessible dialogs and reduced-motion interactions support exploration. Ambience is opt-in.",
      "next": "Test route comprehension and comparison before connecting real tour inventory.",
      "role": "Product design, interaction design and frontend development",
      "responsibility": "Product design, interaction design and frontend development",
      "status": "Portfolio demo with illustrative tours and prices. Enquiries do not create real bookings.",
      "description": "A Kazakh/Russian travel experience that connects destination discovery, tour comparison and immersive stories.",
      "overview": "A Kazakh/Russian travel experience that connects destination discovery, tour comparison and immersive stories.",
      "strategy": "Six tour pages combine route maps, day-by-day programmes and two-tour comparison. Day/night landscapes, optional ambience and a local travel passport extend discovery.",
      "decisions": [
        {
          "title": "Make choices tangible",
          "body": "Six tour pages combine route maps, day-by-day programmes and two-tour comparison."
        },
        {
          "title": "Build a sense of place",
          "body": "Day/night landscapes, optional ambience and a local travel passport extend discovery."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "Vite",
        "Leaflet",
        "Bilingual data",
        "PNG export"
      ],
      "technical": "React / TypeScript / Vite / Leaflet / Bilingual data / PNG export",
      "validation": "The documented project scope covers React / TypeScript / Vite / Leaflet / Bilingual data / PNG export. User and business outcomes have not been measured.",
      "outcome": "Portfolio demo with illustrative tours and prices. Enquiries do not create real bookings.",
      "result": "Portfolio demo with illustrative tours and prices. Enquiries do not create real bookings.",
      "screens": [
        {
          "src": `${B}evidence/joryq.webp`,
          "alt": "JORYQ Travel product overview",
          "label": "01 / Product overview",
          "note": "A Kazakh/Russian travel experience that connects destination discovery, tour comparison and immersive stories."
        }
      ]
    },
    "kk": {
      "alt": "JORYQ Travel өніміне шолу",
      "category": "Саяхат · Интерактивті тәжірибе",
      "typeLabel": "Портфолио демосы",
      "problem": "Бағыттан шабыт алу жеткіліксіз: келушілер нұсқаларды салыстыра алуы үшін маршрут пен бағдарлама туралы нақты ақпарат керек.",
      "audience": "Қазақстандағы саяхат мүмкіндіктерін қарап жүрген қазақтілді және орыстілді келушілер.",
      "constraints": [
        "Маршруттар мен бағалар мысал ретінде берілген.",
        "Өтінімдер нақты брондау жасамайды.",
        "Фондық дыбыс тек қалауымен қосылады, ал интерактивті элементтер қозғалысты азайтуды қолдайды."
      ],
      "journey": [
        "Танысу",
        "Турларды сүзу",
        "Маршрутты зерттеу",
        "Салыстыру",
        "Демо өтінімді байқап көру"
      ],
      "metrics": [
        "6 тур беті",
        "2 турды салыстыру",
        "Қазақша және орысша"
      ],
      "accessibility": "Қолжетімді диалогтар мен қозғалысы азайтылған интерактивті элементтер сайтты зерттеуге көмектеседі. Фондық дыбыс тек қалауымен қосылады.",
      "next": "Нақты турлар базасын қоспас бұрын маршруттың түсініктілігі мен салыстыруды тексеру.",
      "role": "Өнім дизайны, өзара әрекеттесу дизайны және frontend әзірлеу",
      "responsibility": "Өнім дизайны, өзара әрекеттесу дизайны және frontend әзірлеу",
      "status": "Турлары мен бағалары мысал ретінде берілген портфолио демосы. Өтінімдер нақты брондау жасамайды.",
      "description": "Бағыттармен танысуды, турларды салыстыруды және әсерлі әңгімелерді біріктіретін қазақша/орысша саяхат тәжірибесі.",
      "overview": "Бағыттармен танысуды, турларды салыстыруды және әсерлі әңгімелерді біріктіретін қазақша/орысша саяхат тәжірибесі.",
      "strategy": "Алты тур беті маршрут карталарын, күн сайынғы бағдарламаларды және екі турды салыстыруды біріктіреді. Күндізгі/түнгі пейзаждар, қосымша фондық дыбыс және жергілікті саяхат паспорты танысуды толықтырады.",
      "decisions": [
        {
          "title": "Таңдауды нақты ету",
          "body": "Алты тур беті маршрут карталарын, күн сайынғы бағдарламаларды және екі турды салыстыруды біріктіреді."
        },
        {
          "title": "Мекен сезімін жасау",
          "body": "Күндізгі/түнгі пейзаждар, қосымша фондық дыбыс және жергілікті саяхат паспорты танысуды толықтырады."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "Vite",
        "Leaflet",
        "Екітілді деректер",
        "PNG экспорты"
      ],
      "technical": "React / TypeScript / Vite / Leaflet / Екітілді деректер / PNG экспорты",
      "validation": "Құжатталған жоба аясы: React / TypeScript / Vite / Leaflet / екітілді деректер / PNG экспорты. Пайдаланушы және бизнес нәтижелері өлшенбеген.",
      "outcome": "Турлары мен бағалары мысал ретінде берілген портфолио демосы. Өтінімдер нақты брондау жасамайды.",
      "result": "Турлары мен бағалары мысал ретінде берілген портфолио демосы. Өтінімдер нақты брондау жасамайды.",
      "screens": [
        {
          "src": `${B}evidence/joryq.webp`,
          "alt": "JORYQ Travel өніміне шолу",
          "label": "01 / Өнімге шолу",
          "note": "Бағыттармен танысуды, турларды салыстыруды және әсерлі әңгімелерді біріктіретін қазақша/орысша саяхат тәжірибесі."
        }
      ]
    }
  },
  {
    "slug": "mammamia",
    "name": "MammaMia! Studio",
    "year": "2026",
    "kind": "concept",
    "featured": false,
    "url": "https://mammamia-swart-delta.vercel.app/",
    "preview": `${B}evidence/mammamia.webp`,
    "en": {
      "alt": "MammaMia! Studio product overview",
      "category": "Services · Creative studio concept",
      "typeLabel": "Fictional concept",
      "problem": "Creative service discovery needs to convey atmosphere while making services, schedules and prices clear.",
      "audience": "Kazakh- and Russian-speaking visitors exploring photo-room rental, pottery and painting.",
      "constraints": [
        "The studio is fictional; services, prices and schedules are illustrative.",
        "The demo has no live booking backend.",
        "Illustrated motion needs reduced-motion support."
      ],
      "journey": [
        "Explore the studio",
        "Choose a service",
        "Review the schedule",
        "Calculate a price",
        "Prepare an enquiry"
      ],
      "metrics": [
        "Kazakh & Russian",
        "Schedule-aware enquiry",
        "Reduced-motion support"
      ],
      "accessibility": "Responsive layouts and reduced-motion support accompany the illustrated animation and validated enquiry form.",
      "next": "Validate service selection and pricing clarity before integrating real studio schedules.",
      "role": "Art direction, UX/UI, motion and frontend development",
      "responsibility": "Art direction, UX/UI, motion and frontend development",
      "status": "Fictional studio demo with illustrative services, prices and schedules; no live booking backend.",
      "description": "A bilingual concept for an Almaty photo studio, pottery workshop and painting space.",
      "overview": "A bilingual concept for an Almaty photo studio, pottery workshop and painting space.",
      "strategy": "An Aegean-inspired identity and illustrated pottery animation introduce the studio. Service pages connect to a validated form with schedule rules and price calculation.",
      "decisions": [
        {
          "title": "Atmosphere with purpose",
          "body": "An Aegean-inspired identity and illustrated pottery animation introduce the studio."
        },
        {
          "title": "Guide the enquiry",
          "body": "Service pages connect to a validated form with schedule rules and price calculation."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "SVG motion",
        "Pricing logic",
        "WhatsApp handoff"
      ],
      "technical": "React / TypeScript / SVG motion / Pricing logic / WhatsApp handoff",
      "validation": "The documented project scope covers React / TypeScript / SVG motion / Pricing logic / WhatsApp handoff. User and business outcomes have not been measured.",
      "outcome": "Fictional studio demo with illustrative services, prices and schedules; no live booking backend.",
      "result": "Fictional studio demo with illustrative services, prices and schedules; no live booking backend.",
      "screens": [
        {
          "src": `${B}evidence/mammamia.webp`,
          "alt": "MammaMia! Studio product overview",
          "label": "01 / Product overview",
          "note": "A bilingual concept for an Almaty photo studio, pottery workshop and painting space."
        }
      ]
    },
    "kk": {
      "alt": "MammaMia! Studio өніміне шолу",
      "category": "Қызметтер · Шығармашылық студия тұжырымдамасы",
      "typeLabel": "Ойдан шығарылған тұжырымдама",
      "problem": "Шығармашылық қызметтерді таныстыру атмосфераны жеткізіп қана қоймай, қызметтерді, кестені және бағаларды да анық көрсетуі керек.",
      "audience": "Фотобөлме жалдау, қыш құмыра жасау және сурет салу мүмкіндіктерін қарап жүрген қазақтілді және орыстілді келушілер.",
      "constraints": [
        "Студия ойдан шығарылған; қызметтер, бағалар мен кесте мысал ретінде берілген.",
        "Демода нақты брондау backend-і жоқ.",
        "Суретті анимация қозғалысты азайтуды қолдауы керек."
      ],
      "journey": [
        "Студиямен танысу",
        "Қызметті таңдау",
        "Кестені қарау",
        "Бағаны есептеу",
        "Өтінім дайындау"
      ],
      "metrics": [
        "Қазақша және орысша",
        "Кестені ескеретін өтінім",
        "Қозғалысты азайтуды қолдау"
      ],
      "accessibility": "Суретті анимация мен тексерілетін өтінім формасы бейімделетін беттермен және қозғалысты азайтуды қолдаумен бірге жұмыс істейді.",
      "next": "Нақты студия кестесін қоспас бұрын қызмет таңдау мен бағаның түсініктілігін тексеру.",
      "role": "Арт-дирекшн, UX/UI, анимация және frontend әзірлеу",
      "responsibility": "Арт-дирекшн, UX/UI, анимация және frontend әзірлеу",
      "status": "Қызметтері, бағалары мен кестесі мысал ретінде берілген ойдан шығарылған студия демосы; нақты брондау backend-і жоқ.",
      "description": "Алматыдағы фотостудия, қыш құмыра шеберханасы және сурет салу кеңістігіне арналған екітілді тұжырымдама.",
      "overview": "Алматыдағы фотостудия, қыш құмыра шеберханасы және сурет салу кеңістігіне арналған екітілді тұжырымдама.",
      "strategy": "Эгей теңізінен шабыт алған бірегей стиль мен қыш құмыраның суретті анимациясы студияны таныстырады. Қызмет беттері кесте ережелері мен баға есебі бар тексерілетін формаға жалғасады.",
      "decisions": [
        {
          "title": "Мақсаты бар атмосфера",
          "body": "Эгей теңізінен шабыт алған бірегей стиль мен қыш құмыраның суретті анимациясы студияны таныстырады."
        },
        {
          "title": "Өтінімге бағыттау",
          "body": "Қызмет беттері кесте ережелері мен баға есебі бар тексерілетін формаға жалғасады."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "SVG анимациясы",
        "Баға есептеу логикасы",
        "WhatsApp-қа өту"
      ],
      "technical": "React / TypeScript / SVG анимациясы / Баға есептеу логикасы / WhatsApp-қа өту",
      "validation": "Құжатталған жоба аясы: React / TypeScript / SVG анимациясы / баға есептеу логикасы / WhatsApp-қа өту. Пайдаланушы және бизнес нәтижелері өлшенбеген.",
      "outcome": "Қызметтері, бағалары мен кестесі мысал ретінде берілген ойдан шығарылған студия демосы; нақты брондау backend-і жоқ.",
      "result": "Қызметтері, бағалары мен кестесі мысал ретінде берілген ойдан шығарылған студия демосы; нақты брондау backend-і жоқ.",
      "screens": [
        {
          "src": `${B}evidence/mammamia.webp`,
          "alt": "MammaMia! Studio өніміне шолу",
          "label": "01 / Өнімге шолу",
          "note": "Алматыдағы фотостудия, қыш құмыра шеберханасы және сурет салу кеңістігіне арналған екітілді тұжырымдама."
        }
      ]
    }
  },
  {
    "slug": "bagyt",
    "name": "BAGYT Academy",
    "year": "2026",
    "kind": "concept",
    "featured": false,
    "url": "https://bagyt-mauve.vercel.app/",
    "preview": `${B}evidence/bagyt.webp`,
    "en": {
      "alt": "BAGYT Academy product overview",
      "category": "Education · Course discovery concept",
      "typeLabel": "Fictional concept",
      "problem": "Learners comparing different programmes need a manageable way to narrow their options.",
      "audience": "Kazakh- and Russian-speaking learners exploring language and creative programmes.",
      "constraints": [
        "The academy is fictional; courses and fees are illustrative.",
        "Consultation forms do not send requests.",
        "Interactive discovery needs keyboard access and accessible dialogs."
      ],
      "journey": [
        "Explore the compass",
        "Filter programmes",
        "Compare courses",
        "Try the finder",
        "Try a demo consultation"
      ],
      "metrics": [
        "2-programme comparison",
        "3-question finder",
        "Kazakh & Russian"
      ],
      "accessibility": "Keyboard interactions, accessible modal focus, responsive navigation and reduced-motion transitions support discovery.",
      "next": "Test the finder and comparison flow with prospective learners before connecting real course data.",
      "role": "Product design, interaction design and frontend development",
      "responsibility": "Product design, interaction design and frontend development",
      "status": "Fictional academy demo. Courses and fees are illustrative; consultation forms do not send requests.",
      "description": "A Kazakh/Russian course-discovery concept for learners comparing language and creative programmes.",
      "overview": "A Kazakh/Russian course-discovery concept for learners comparing language and creative programmes.",
      "strategy": "An interactive compass and course filters make exploration approachable. Two-course comparison and a three-question finder help narrow the options.",
      "decisions": [
        {
          "title": "Start with a direction",
          "body": "An interactive compass and course filters make exploration approachable."
        },
        {
          "title": "Compare before choosing",
          "body": "Two-course comparison and a three-question finder help narrow the options."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "React Router",
        "Bilingual data",
        "Accessible dialogs"
      ],
      "technical": "React / TypeScript / React Router / Bilingual data / Accessible dialogs",
      "validation": "The documented project scope covers React / TypeScript / React Router / Bilingual data / Accessible dialogs. User and business outcomes have not been measured.",
      "outcome": "Fictional academy demo. Courses and fees are illustrative; consultation forms do not send requests.",
      "result": "Fictional academy demo. Courses and fees are illustrative; consultation forms do not send requests.",
      "screens": [
        {
          "src": `${B}evidence/bagyt.webp`,
          "alt": "BAGYT Academy product overview",
          "label": "01 / Product overview",
          "note": "A Kazakh/Russian course-discovery concept for learners comparing language and creative programmes."
        }
      ]
    },
    "kk": {
      "alt": "BAGYT Academy өніміне шолу",
      "category": "Білім · Курс таңдау тұжырымдамасы",
      "typeLabel": "Ойдан шығарылған тұжырымдама",
      "problem": "Әртүрлі бағдарламаларды салыстырып жүрген үйренушілерге таңдауды тарылтудың ыңғайлы жолы керек.",
      "audience": "Тіл және шығармашылық бағдарламаларын қарап жүрген қазақтілді және орыстілді үйренушілер.",
      "constraints": [
        "Академия ойдан шығарылған; курстар мен төлемдер мысал ретінде берілген.",
        "Кеңес алу формалары өтінім жібермейді.",
        "Интерактивті таңдау үшін пернетақтамен басқару және қолжетімді диалогтар қажет."
      ],
      "journey": [
        "Компаспен танысу",
        "Бағдарламаларды сүзу",
        "Курстарды салыстыру",
        "Іріктеу құралын байқап көру",
        "Демо кеңесті байқап көру"
      ],
      "metrics": [
        "2 бағдарламаны салыстыру",
        "3 сұрақтық іріктеу",
        "Қазақша және орысша"
      ],
      "accessibility": "Пернетақтамен басқару, модаль терезедегі қолжетімді фокус, бейімделетін навигация және қозғалысы азайтылған ауысулар таңдауды жеңілдетеді.",
      "next": "Нақты курс деректерін қоспас бұрын іріктеу құралы мен салыстыруды болашақ үйренушілермен тексеру.",
      "role": "Өнім дизайны, өзара әрекеттесу дизайны және frontend әзірлеу",
      "responsibility": "Өнім дизайны, өзара әрекеттесу дизайны және frontend әзірлеу",
      "status": "Ойдан шығарылған академия демосы. Курстар мен төлемдер мысал ретінде берілген; кеңес алу формалары өтінім жібермейді.",
      "description": "Тіл және шығармашылық бағдарламаларын салыстыратын үйренушілерге арналған қазақша/орысша курс таңдау тұжырымдамасы.",
      "overview": "Тіл және шығармашылық бағдарламаларын салыстыратын үйренушілерге арналған қазақша/орысша курс таңдау тұжырымдамасы.",
      "strategy": "Интерактивті компас пен курс сүзгілері зерттеуді жеңілдетеді. Екі курсты салыстыру және үш сұрақтық іріктеу құралы таңдауды тарылтуға көмектеседі.",
      "decisions": [
        {
          "title": "Бағыттан бастау",
          "body": "Интерактивті компас пен курс сүзгілері зерттеуді жеңілдетеді."
        },
        {
          "title": "Таңдамас бұрын салыстыру",
          "body": "Екі курсты салыстыру және үш сұрақтық іріктеу құралы таңдауды тарылтуға көмектеседі."
        }
      ],
      "capabilities": [
        "React",
        "TypeScript",
        "React Router",
        "Екітілді деректер",
        "Қолжетімді диалогтар"
      ],
      "technical": "React / TypeScript / React Router / Екітілді деректер / Қолжетімді диалогтар",
      "validation": "Құжатталған жоба аясы: React / TypeScript / React Router / екітілді деректер / қолжетімді диалогтар. Пайдаланушы және бизнес нәтижелері өлшенбеген.",
      "outcome": "Ойдан шығарылған академия демосы. Курстар мен төлемдер мысал ретінде берілген; кеңес алу формалары өтінім жібермейді.",
      "result": "Ойдан шығарылған академия демосы. Курстар мен төлемдер мысал ретінде берілген; кеңес алу формалары өтінім жібермейді.",
      "screens": [
        {
          "src": `${B}evidence/bagyt.webp`,
          "alt": "BAGYT Academy өніміне шолу",
          "label": "01 / Өнімге шолу",
          "note": "Тіл және шығармашылық бағдарламаларын салыстыратын үйренушілерге арналған қазақша/орысша курс таңдау тұжырымдамасы."
        }
      ]
    }
  }
]
