import type { L } from './types'
import { B } from './base'

/** Motion pieces. Video files and poster frames live in public/motion/. */
export interface MotionPiece {
  id: string
  title: string
  /** video file, or omit for a live code piece */
  video?: string
  live?: string
  poster: string
  /** width / height */
  ratio: number
  tags: string[]
  caption: L
}

const m = (id: string, ext = 'mp4') => ({ video: `${B}motion/${id}.${ext}`, poster: `${B}motion/${id}.webp` })

export const motion: MotionPiece[] = [
  {
    id: 'harleyquinn', title: 'Harley Quinn', ...m('harleyquinn'), ratio: 16 / 9, tags: ['title sequence', 'type'],
    caption: {
      en: 'Title sequence for a Harley Quinn show. Two sliders drive the chaos: Variety scrambles every letter’s font, shape and tilt, Color floods it red and black, until it all snaps into the episode card: Gotham, 2:00 AM. The randomness is seeded, so the chaos renders the same every time.',
      kk: 'Harley Quinn шоуына арналған титр. Екі слайдер хаосты басқарады: Variety әр әріптің шрифтін, пішінін, бұрылысын араластырады, Color оны қызыл-қараға бояйды, соңында бәрі эпизод картасына жиналады: Gotham, 2:00 AM.',
    },
  },
  {
    id: 'glitch-type-machine', title: 'Glitch Type Machine', live: 'https://aqinaq.github.io/glitch-type-machine/',
    poster: `${B}motion/glitch-type-machine.webp`, ratio: 16 / 9, tags: ['creative coding', 'interactive'],
    caption: {
      en: 'An interactive type machine built from ASCII characters. The eyes, the glow and the glitch are all live code in the browser: open it and play.',
      kk: 'ASCII таңбаларынан құралған интерактивті типографика машинасы. Көздер де, жарқыл да, глитч те браузерде тікелей жұмыс істейтін код: ашып, ойнап көріңіз.',
    },
  },
  {
    id: 'uakytyn-bar-ma', title: 'Уақытың бар ма', ...m('uakytyn-bar-ma', 'webm'), ratio: 1, tags: ['Kazakh type', 'physics'],
    caption: {
      en: '“Do you have time?” A clock whose face is a stretchy shell wrapped around its own letters. The letters fall with real physics (Matter.js), the face shrinks and the red takes over, and every sweep of the hand pulls it open again.',
      kk: 'Сағаттың беті — өз әріптерін орап тұрған созылмалы қабықша. Әріптер шынайы физикамен (Matter.js) құлайды, бет кішірейіп, қызыл түс басып алады, ал тіл әр айналғанда оны қайта ашады.',
    },
  },
  {
    id: 'all-of-the-lights', title: 'All of the Lights', ...m('all-of-the-lights'), ratio: 16 / 9, tags: ['kinetic type', 'music edit'],
    caption: {
      en: 'A kinetic-type edit cut to 142 BPM, with a palette from the My Beautiful Dark Twisted Fantasy cover. Every lyric turns into a figure: cars become light trails, a star becomes a shooting star, the lights become a Vegas marquee.',
      kk: '142 BPM битке құрылған кинетикалық типографика. Түстер My Beautiful Dark Twisted Fantasy мұқабасынан. Әннің әр жолы фигураға айналады: көліктер — жарық ізіне, жұлдыз — құйрықты жұлдызға, шамдар — Вегас маркизіне.',
    },
  },
  {
    id: 'mug-ad', title: 'Mug Ad', ...m('mug-ad'), ratio: 4 / 5, tags: ['product ad', 'concept'],
    caption: {
      en: 'Concept ad for a pink I ♥ NY mug: a liquid heart tips over and pours into the mug in one curved stream, then the mug does a happy hop. Concept only, not affiliated with I ♥ NY.',
      kk: 'Қызғылт I ♥ NY кружкасына концепт-жарнама: сұйық жүрек аударылып, кружкаға бір иілген ағынмен құйылады, соңында кружка қуанып секіреді. Тек концепт, брендпен байланысы жоқ.',
    },
  },
  {
    id: 'transitions-lab', title: 'Transitions Lab', ...m('transitions-lab'), ratio: 16 / 9, tags: ['transitions', '120 BPM'],
    caption: {
      en: 'Three scenes joined four ways (match cut, morph, smear and mask wipe), all landing on a 120 BPM beat. Same words, different transition, completely different feeling.',
      kk: 'Үш көрініс төрт тәсілмен жалғанады (match cut, morph, smear, mask wipe), бәрі 120 BPM битке түседі. Сөздер бірдей, өткел басқа, сезім мүлде басқа.',
    },
  },
  {
    id: '6words2learn', title: '6words2learn', ...m('6words2learn'), ratio: 1, tags: ['motion principles'],
    caption: {
      en: 'Six motion principles on one word: easing, overlap, stagger, overshoot, hold and loop. A study in how small timing choices make type feel alive.',
      kk: 'Бір сөзде алты анимация принципі: easing, overlap, stagger, overshoot, hold және loop. Кішкентай тайминг шешімдері мәтінді қалай тірілтетінін көрсететін зерттеу.',
    },
  },
]
