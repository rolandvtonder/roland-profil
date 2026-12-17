// Thumbnail for a work capture: top of the strip, 720x480, same as the rest.
//   node make-thumb.mjs <full.webp> <thumbs/out.webp>
import puppeteer from 'puppeteer-core'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const [src, out] = process.argv.slice(2)
const TW = 720, TH = 480
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const b64 = (await readFile(src)).toString('base64')
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true })
const page = await browser.newPage()
await page.setContent('<html><body></body></html>')

const data = await page.evaluate(async (b64, TW, TH) => {
  const img = new Image()
  img.src = 'data:image/webp;base64,' + b64
  await img.decode()
  const c = document.createElement('canvas')
  c.width = TW; c.height = TH
  const ctx = c.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  // Top of the strip, cropped to the thumbnail's aspect ratio.
  const sh = Math.round(img.naturalWidth * (TH / TW))
  ctx.drawImage(img, 0, 0, img.naturalWidth, sh, 0, 0, TW, TH)
  return c.toDataURL('image/webp', 0.82)
}, b64, TW, TH)

await mkdir(path.dirname(out), { recursive: true })
await writeFile(out, Buffer.from(data.split(',')[1], 'base64'))
console.log(`  ${path.basename(out)}  ${TW}x${TH}`)
await browser.close()
