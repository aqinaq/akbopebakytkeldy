// Graphic design archive. Add a poster: drop the image in public/graphic-design and add an entry.
import type { Poster } from './types'
import { B } from './base'

export const posters: Poster[] = [
  {
    "id": "01",
    "title": "Lalagül",
    "series": "main",
    "src": `${B}graphic-design/lalagul.webp`,
    "en": "Album cover for Lalagül, the second studio album by singer-songwriter Ayau: a lilac field of flowers, a swash script logotype and the tracklist scattered like petals.",
    "kk": "Әнші Аяудың екінші студиялық альбомы «Лалагүлге» арналған мұқаба: күлгін гүлдер, әсем жазу логотипі және жапырақтай шашылған әндер тізімі."
  },
  {
    "id": "02",
    "title": "Kök Coffee",
    "series": "main",
    "src": `${B}graphic-design/kok-coffee.webp`,
    "en": "Menu poster for a coffee shop: cut-out desserts on sticker shapes, bubbly blue type and the prices built right into the collage.",
    "kk": "Кофеханаға арналған мәзір-постер: стикер пішіндердегі десерттер, көпіршікті көк шрифт және коллажға кіріктірілген бағалар."
  },
  {
    "id": "03",
    "title": "Shinkai Sushi",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-1.webp`,
    "en": "The opening poster: a full sushi set shot from above on a red field, with the brand name stacked like a sign.",
    "kk": "Ашылу постері: қызыл фондағы толық суши сеті жоғарыдан түсірілген, бренд атауы маңдайша сияқты орналасқан."
  },
  {
    "id": "04",
    "title": "What makes Claude different?",
    "series": "claude",
    "src": `${B}graphic-design/claude-1.webp`,
    "en": "Cover slide: a scalloped cloud frame asks the question the whole carousel answers.",
    "kk": "Мұқаба слайд: толқынды бұлт жақтау бүкіл карусель жауап беретін сұрақты қояды."
  },
  {
    "id": "05",
    "title": "Are You Bored Yet",
    "series": "main",
    "src": `${B}graphic-design/are-you-bored-yet.webp`,
    "en": "Type experiment: a red question mark cuts through blurred letters, so the words only come together when you look closer.",
    "kk": "Типографикалық эксперимент: қызыл сұрақ белгісі бұлыңғыр әріптерді кесіп өтеді, сөздер жақыннан қарағанда ғана жиналады."
  },
  {
    "id": "06",
    "title": "Claude Code",
    "series": "claude",
    "src": `${B}graphic-design/claude2.webp`,
    "en": "How Claude works inside the terminal as an agent: a mock terminal window carries the explanation.",
    "kk": "Claude терминалда агент ретінде қалай жұмыс істейді: түсіндірмені терминал терезесінің макеті көтереді."
  },
  {
    "id": "07",
    "title": "Memory",
    "series": "claude",
    "src": `${B}graphic-design/claude3.webp`,
    "en": "The 200k-token context, made tangible: a split layout with “500 pages in one go” as the headline number.",
    "kk": "200 мың токендік контекст көзге көрінетіндей: «бір мезетте 500 бет» деген басты сан бар екіге бөлінген макет."
  },
  {
    "id": "08",
    "title": "Artifacts",
    "series": "claude",
    "src": `${B}graphic-design/claude4.webp`,
    "en": "Artifacts explained: a framed browser window shows code, documents and graphics opening beside the chat.",
    "kk": "Артефактілер: жақтаулы браузер терезесі чаттың қасында ашылатын код, құжат пен графиканы көрсетеді."
  },
  {
    "id": "09",
    "title": "Clarifying questions",
    "series": "claude",
    "src": `${B}graphic-design/claude5.webp`,
    "en": "Why Claude asks before it answers: a real question-picker UI sits under the copy.",
    "kk": "Claude неге алдымен сұрайды: мәтіннің астында нақты сұрақ таңдау интерфейсі тұр."
  },
  {
    "id": "10",
    "title": "Claude Design",
    "series": "claude",
    "src": `${B}graphic-design/claude6.webp`,
    "en": "Slides, prototypes and posters from a chat: a scalloped pattern frames the Claude Design start screen.",
    "kk": "Чат арқылы слайд, прототип, постер: толқынды өрнек Claude Design бастапқы экранын жақтайды."
  },
  {
    "id": "11",
    "title": "Cowork",
    "series": "claude",
    "src": `${B}graphic-design/claude7.webp`,
    "en": "Connectors: the app list (Drive, Gmail, Slack, GitHub, Figma…) becomes the texture of the slide.",
    "kk": "Коннекторлар: қосымшалар тізімі (Drive, Gmail, Slack, GitHub, Figma…) слайдтың текстурасына айналады."
  },
  {
    "id": "12",
    "title": "Thank you",
    "series": "claude",
    "src": `${B}graphic-design/claude8.webp`,
    "en": "Closing slide: the mission line and a claude.ai button to end the carousel on an action.",
    "kk": "Соңғы слайд: миссия жолы мен claude.ai батырмасы карусельді әрекетпен аяқтайды."
  },
  {
    "id": "13",
    "title": "Just Start by Copying",
    "series": "main",
    "src": `${B}graphic-design/copying.webp`,
    "en": "Skater silhouettes in mint on navy for a simple idea: every style begins by copying the people you admire.",
    "kk": "Қою көк фонда жалбыз түсті скейтер сұлбалары: әр стиль өзің ұнататын адамдарды қайталаудан басталады."
  },
  {
    "id": "14",
    "title": "Macaron",
    "series": "dessert",
    "src": `${B}graphic-design/dessert2.webp`,
    "en": "Blackberry macarons under a giant italic MACARON set across olive stripes.",
    "kk": "Зәйтүн жолақтардың үстіндегі алып көлбеу MACARON жазуы астындағы қарақат макарондар."
  },
  {
    "id": "15",
    "title": "Open Now",
    "series": "dessert",
    "src": `${B}graphic-design/dessert3.webp`,
    "en": "The café opening poster: a moody photo, gold serif type and the Jardin des Macarons name.",
    "kk": "Кафенің ашылу постері: күңгірт фото, алтын серифті шрифт және Jardin des Macarons атауы."
  },
  {
    "id": "16",
    "title": "As Much as I Love Macarons",
    "series": "dessert",
    "src": `${B}graphic-design/dessert4.webp`,
    "en": "A love line set in red serif, with macarons tumbling diagonally across the page.",
    "kk": "Қызыл серифпен терілген махаббат жолы, бетті диагональ бойымен кесіп өтетін макарондар."
  },
  {
    "id": "17",
    "title": "Better Bites",
    "series": "dessert",
    "src": `${B}graphic-design/dessert5.webp`,
    "en": "A pattern of pastel macarons with one quiet gold script logo in the middle.",
    "kk": "Пастель макарондардың өрнегі, ортасында бір ғана сабырлы алтын логотип."
  },
  {
    "id": "18",
    "title": "New New New",
    "series": "dessert",
    "src": `${B}graphic-design/dessert6.webp`,
    "en": "New flavours announcement: repeating headline, three macarons and an Order Now button.",
    "kk": "Жаңа дәмдер хабарландыруы: қайталанатын тақырып, үш макарон және Order Now батырмасы."
  },
  {
    "id": "19",
    "title": "Figure 1",
    "series": "dessert",
    "src": `${B}graphic-design/dessert8.webp`,
    "en": "A textbook-style poster: a macaron stack “figure” on halftone paper with a caption.",
    "kk": "Оқулық стиліндегі постер: растрлы қағаздағы макарон «суреті» мен оның түсініктемесі."
  },
  {
    "id": "20",
    "title": "Macaron Menu",
    "series": "dessert",
    "src": `${B}graphic-design/dessert9.webp`,
    "en": "The full menu: classic, premium, seasonal and floral flavours and gift boxes in a clean editorial grid.",
    "kk": "Толық мәзір: классикалық, премиум, маусымдық және гүлді дәмдер мен сыйлық қораптары таза редакциялық торда."
  },
  {
    "id": "21",
    "title": "Birthday Cake",
    "series": "dessert",
    "src": `${B}graphic-design/desserts7.webp`,
    "en": "A macaron tower with roses, script headline and an order line: the café’s celebration offer.",
    "kk": "Раушандары бар макарон мұнарасы, әсем тақырып және тапсырыс жолы: кафенің мерекелік ұсынысы."
  },
  {
    "id": "22",
    "title": "Today’s Menu",
    "series": "dessert",
    "src": `${B}graphic-design/desserts.webp`,
    "en": "Cherry-pistachio macarons and a big red TODAY’S MENU on crinkled paper.",
    "kk": "Шие-пісте макарондары және мыжылған қағаздағы үлкен қызыл TODAY’S MENU жазуы."
  },
  {
    "id": "23",
    "title": "Idea",
    "series": "main",
    "src": `${B}graphic-design/idea.webp`,
    "en": "BOPE No.1: the letters of IDEA tilt and break apart next to a light bulb, testing how far a word can fall before it stops reading.",
    "kk": "BOPE No.1: IDEA әріптері шамның жанында қисайып, бөлшектенеді — сөз оқылмай қалғанша қаншалықты құлай алатынын тексеру."
  },
  {
    "id": "25",
    "title": "Light",
    "series": "main",
    "src": `${B}graphic-design/light.webp`,
    "en": "A glowing figure walks into a sunlit garden while the word Light sinks into the trees.",
    "kk": "Нұрлы сұлба күн шуақты баққа кіреді, ал Light сөзі ағаштардың арасына сіңеді."
  },
  {
    "id": "26",
    "title": "Pizza",
    "series": "main",
    "src": `${B}graphic-design/pizza.webp`,
    "en": "Happy-hour poster: giant PIZZA letters with real slices inside the letterforms, on loud orange.",
    "kk": "Happy hour постері: ашық қызғылт сары фондағы алып PIZZA әріптерінің ішінде нағыз пицца тілімдері."
  },
  {
    "id": "27",
    "title": "Celebrate the Small Things",
    "series": "main",
    "src": `${B}graphic-design/smallthings.webp`,
    "en": "A neon gradient and sparkles for a small reminder: give yourself credit for little victories.",
    "kk": "Неон градиент пен жұлдызшалар: кішкентай жеңістеріңді бағала деген еске салу."
  },
  {
    "id": "28",
    "title": "Happy Hours",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-2.webp`,
    "en": "A single shrimp nigiri over a wall of hand-lettered “sushi”, with the happy-hour times stacked on top.",
    "kk": "Қолмен жазылған «sushi» қабырғасының үстіндегі бір асшаян нигири және happy hour уақыты."
  },
  {
    "id": "29",
    "title": "Tokyo Tower",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-3.webp`,
    "en": "A tower of sushi stands in for Tokyo Tower between the kanji for “sushi” and “Tokyo”.",
    "kk": "«Суши» мен «Токио» иероглифтерінің арасында суши мұнарасы Токио мұнарасының орнын басады."
  },
  {
    "id": "30",
    "title": "It’s Time to Play",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-4.webp`,
    "en": "Rolls placed as pieces on a chessboard, with red type inviting you to play.",
    "kk": "Шахмат тақтасындағы фигуралардың орнына роллдар, ойнауға шақыратын қызыл жазу."
  },
  {
    "id": "31",
    "title": "Place to Hang Out",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-5.webp`,
    "en": "Friends’ hands and chopsticks reach for one plate: the restaurant as a place to meet.",
    "kk": "Достардың қолдары мен таяқшалары бір табаққа созылады: мейрамхана — кездесу орны."
  },
  {
    "id": "32",
    "title": "Japan Cuisine",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-6.webp`,
    "en": "Oversized black type with sushi tucked between the letters and a daruma stamp.",
    "kk": "Әріптердің арасына суши тығылған алып қара шрифт және дарума мөрі."
  },
  {
    "id": "33",
    "title": "Itadakimasu",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-7.webp`,
    "en": "A close crop of a first bite, with “itadakimasu” brushed across in red.",
    "kk": "Алғашқы тістеудің жақын кадры, үстінен қызылмен «itadakimasu» жазылған."
  },
  {
    "id": "34",
    "title": "Handcrafted",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-8.webp`,
    "en": "A dark, quiet photo of a single roll and the line “handcrafted sushi for Japan cuisine lovers”.",
    "kk": "Бір роллдың күңгірт, тыныш фотосы және «handcrafted sushi for Japan cuisine lovers» жолы."
  },
  {
    "id": "35",
    "title": "Anatomy of a Roll",
    "series": "sushi",
    "src": `${B}graphic-design/sushi-9.webp`,
    "en": "An infographic poster: every layer of an uramaki labelled like a diagram, in English and Japanese.",
    "kk": "Инфографика-постер: урамакидің әр қабаты сызбадағыдай ағылшын және жапон тілінде белгіленген."
  }
]
