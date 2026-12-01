// Purpose-built ad creative, as opposed to the portfolio cards.
//
// The project cards show the work to someone who already knows who Roland is.
// This has to stop a stranger: it leads with the offer, backs it with proof,
// and says where to go. Almost no copy, because it is read at thumb speed in
// a feed, not studied.
//
//   node scripts/make-ad-creative.mjs
//
// Output: social-posts/ads/free-preview-{square,story}.png

import { writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const C = {
  page: '#060A14',
  lineStrong: 'rgba(141, 181, 255, 0.26)',
  ink: '#F4F7FF',
  inkMuted: '#A9B4CC',
  accentBright: '#5B95FF',
  accentSoft: '#8DB5FF',
  star: '#FFC24B',
}

const sizes = [
  { slug: 'free-preview-square', w: 1080, h: 1080, scale: 1 },
  // 4:5 is the tallest a feed post renders without cropping, and it takes up
  // noticeably more screen than a square on a phone.
  { slug: 'free-preview-portrait', w: 1080, h: 1350, scale: 1 },
]

const logo = (s) => `<svg width="${s}" height="${s}" viewBox="6.2 6 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.6 20.2 22.4 24.6" stroke="${C.accentBright}" stroke-width="3" stroke-linecap="round"/>
  <path d="M11 23.5V8.5h5.25a4.5 4.5 0 0 1 0 9H11" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

const star = `<svg width="26" height="26" viewBox="0 0 24 24" fill="${C.star}"><path d="M12 2l2.9 6.3 6.8.8-5 4.7 1.3 6.8L12 17.3 5.9 20.6l1.4-6.8-5-4.7 6.8-.8z"/></svg>`

function html({ w, h }) {
  const tall = h > w
  const head = tall ? 92 : 80
  return `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: ${w}px; height: ${h}px; overflow: hidden; background: ${C.page};
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
  }
  .stage { position: relative; width: 100%; height: 100%; padding: 76px; display: flex; flex-direction: column; }
  .glow {
    position: absolute; top: -300px; right: -220px; width: 1000px; height: 1000px; border-radius: 50%;
    background: radial-gradient(circle, rgba(61,126,255,0.30) 0%, rgba(61,126,255,0.10) 44%, transparent 70%);
  }
  .glow-2 {
    position: absolute; bottom: -340px; left: -240px; width: 820px; height: 820px; border-radius: 50%;
    background: radial-gradient(circle, rgba(61,126,255,0.16) 0%, transparent 66%);
  }
  .brand { position: relative; display: flex; align-items: center; gap: 14px; }
  .brand .name { font-size: 27px; font-weight: 800; letter-spacing: -0.02em; color: ${C.ink}; }

  .mid { position: relative; flex: 1; display: flex; flex-direction: column; justify-content: center; }
  h1 {
    font-size: ${head}px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.04; color: ${C.ink};
  }
  h1 .accent { color: ${C.accentSoft}; }
  .sub { margin-top: 26px; font-size: 29px; font-weight: 500; line-height: 1.42; color: ${C.inkMuted}; max-width: 24ch; }

  .foot { position: relative; }
  .proof { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
  .proof .item { display: flex; align-items: center; gap: 9px; font-size: 24px; font-weight: 600; color: ${C.ink}; }
  .dot { width: 5px; height: 5px; border-radius: 50%; background: ${C.lineStrong}; }
  .cta {
    margin-top: 30px; display: inline-flex; align-items: center; gap: 12px;
    padding: 22px 34px; border-radius: 999px;
    font-size: 27px; font-weight: 700; letter-spacing: -0.01em; color: #FFFFFF;
    background: #2A62F4; box-shadow: 0 18px 50px rgba(42,98,244,0.35);
  }
</style></head>
<body>
  <div class="stage">
    <div class="glow"></div><div class="glow-2"></div>
    <div class="brand">${logo(44)}<span class="name">Roland Web Design</span></div>

    <div class="mid">
      <h1>I'll design your<br>new homepage.<br><span class="accent">Free.</span></h1>
      <p class="sub">See it before you pay a cent. If you don't love it, you owe me nothing.</p>
    </div>

    <div class="foot">
      <div class="proof">
        <span class="item">${star} 5.0 on Google</span>
        <span class="dot"></span>
        <span class="item">5 live client sites</span>
      </div>
      <div class="cta">rolandwebdesign.co.za</div>
    </div>
  </div>
</body></html>`
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
const page = await browser.newPage()
const outDir = path.join(root, 'social-posts/ads')
await mkdir(outDir, { recursive: true })

for (const size of sizes) {
  await page.setViewport({ width: size.w, height: size.h, deviceScaleFactor: size.scale })
  await page.setContent(html(size), { waitUntil: 'load', timeout: 60000 })
  await page.evaluate(() => document.fonts.ready)
  if (!(await page.evaluate(() => document.fonts.check('800 80px "Plus Jakarta Sans"'))))
    throw new Error('Plus Jakarta Sans did not load')

  await writeFile(path.join(outDir, `${size.slug}.png`), await page.screenshot({ type: 'png' }))
  console.log(`  ${size.slug}.png  ${size.w}x${size.h}`)
}

await browser.close()
console.log(`\n${sizes.length} ad creatives in social-posts/ads/`)
