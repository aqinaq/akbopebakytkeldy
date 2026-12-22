// Prints cv/cv-en.html to public/akbope-cv.pdf with Chrome.
// Run from site/:  node cv/print.mjs   (needs: npm i -D playwright-core)
import { chromium } from 'playwright-core'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const jobs = [{ src: 'cv-en.html', out: '../public/akbope-cv.pdf' }]

const browser = await chromium.launch({ executablePath: chrome })
for (const j of jobs) {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(path.join(here, j.src)).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: path.join(here, j.out), format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log('wrote', j.out)
}
await browser.close()
