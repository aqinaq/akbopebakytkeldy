// The five parts of the brain and the field each one holds.
// Order matters: index = brain part (0 frontal, 1 parietal, 2 temporal, 3 occipital, 4 cerebellum).
import type { L } from './types'

export type FieldKey = 'about' | 'product' | 'experience' | 'graphic' | 'motion'

export type Field = {
  key: FieldKey
  tint: string
  part: L
  title: L
  /** Why this part: shown small in the hologram. */
  why: L
  /** Where the label sits relative to the part on screen, in px: [x, y]. Negative x = label on the left. */
  off: [number, number]
}

export const fields: Field[] = [
  {
    key: 'about',
    tint: '#7fd1ff',
    part: { en: 'Frontal lobe', kk: 'Маңдай бөлігі' },
    title: { en: 'About me', kk: 'Мен туралы' },
    why: { en: 'Frontal lobe: personality and plans.', kk: 'Маңдай бөлігі: мінез бен жоспарлар.' },
    off: [-170, -90],
  },
  {
    key: 'product',
    tint: '#c49bff',
    part: { en: 'Parietal lobe', kk: 'Төбе бөлігі' },
    title: { en: 'Product & web', kk: 'Өнім және веб' },
    why: { en: 'Parietal lobe: logic, space and building things.', kk: 'Төбе бөлігі: логика, кеңістік және құрастыру.' },
    off: [110, -130],
  },
  {
    key: 'experience',
    tint: '#ff8fc7',
    part: { en: 'Temporal lobe', kk: 'Самай бөлігі' },
    title: { en: 'Experience', kk: 'Тәжірибе' },
    why: { en: 'Temporal lobe: memory.', kk: 'Самай бөлігі: жады.' },
    off: [-190, 100],
  },
  {
    key: 'graphic',
    tint: '#ffd84d',
    part: { en: 'Occipital lobe', kk: 'Шүйде бөлігі' },
    title: { en: 'Graphic design', kk: 'Графикалық дизайн' },
    why: { en: 'Occipital lobe: vision.', kk: 'Шүйде бөлігі: көру.' },
    off: [130, -30],
  },
  {
    key: 'motion',
    tint: '#7ee8ad',
    part: { en: 'Cerebellum', kk: 'Мишық' },
    title: { en: 'Motion design', kk: 'Моушн-дизайн' },
    why: { en: 'Cerebellum: movement.', kk: 'Мишық: қозғалыс.' },
    off: [120, 90],
  },
]
