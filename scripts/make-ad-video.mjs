// The package ad, with the website actually scrolling inside the browser.
//
// Same trick as the reels: a surround with a transparent window, laid over a
// pan of the existing full-page capture. Everything else -- price, checklist,
// WhatsApp number -- stays fixed, so a feed scroller gets the whole offer
// whether they watch one second or twelve.
//
//   node scripts/make-ad-video.mjs
//
// Output: social-posts/ads/package-video.mp4  (1080x1350, 12s)

import { spawn } from 'node:child_process'
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'
import ffmpegPath from 'ffmpeg-static'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

// 4:5, the tallest a feed video renders without cropping.
const W = 1080
const H = 1350
const PAD = 60
const BAR_Y = 528
const BAR_H = 38

// The scrolling window differs by layout, and ffmpeg needs the same numbers
// the CSS used, so they live here rather than being inferred from a render.
const GEO = {
  package: { x: 60, y: BAR_Y + BAR_H, w: 960, h: 556 },
  phone: { x: 626, y: 296, w: 372, h: 800 },
}

const FPS = 30
const HOLD = 1
const SCROLL = 9
const DUR = HOLD * 2 + SCROLL // 11s of motion...
const TOTAL = 12 // ...and a beat on the end

// PRICE DIVERGENCE, 2026-12-01. The ads say R5 000; content.ts still says
// R3 500 and so do /pricing/, the FAQ and every CTA on the site. Roland chose
// to move the ads first and the site later. Until the site catches up, anyone
// who clicks through finds the lower number and can quote it back at him --
// so this is a temporary state, not the arrangement.
const SITES = {
  karam: { image: 'public/work/karam-motors.webp', domain: 'karammotors.co.za' },
  bokkoms: { image: 'public/work/bokkoms.webp', domain: 'stayatbokkomsinpaternoster.com' },
}

// Two layouts, because one of them has to lose.
//
// `package` is dense: price, checklist, desktop browser. It answers every
// question a stranger has in one frame, which is what South African web design
// ads do and what Roland's minimal first attempt did not.
//
// `phone` is the opposite bet: bold type, one device, no list. It shows the
// site on a phone because that is how almost everyone in this audience browses,
// and it uses a different client so the two ads do not look like one campaign
// about one dealership.
//
// Research says the format that actually wins for local service businesses is
// neither -- it is the owner talking to camera on a phone. That needs Roland
// in front of a lens, which is a separate job. These are what can ship today.
const variants = [
  { slug: 'package', layout: 'package', site: 'karam', h1: 'A website that<br>brings you<br><em>more calls.</em>' },
  { slug: 'package-bakkie', layout: 'package', site: 'karam', h1: "You wouldn't buy<br>a bakkie without<br><em>driving it.</em>" },
  { slug: 'phone-bakkie', layout: 'phone', site: 'bokkoms', h1: "You wouldn't buy<br>a bakkie without<br><em>driving it.</em>" },
]

const C = {
  page: '#060A14',
  surface2: '#111B31',
  line: 'rgba(141, 181, 255, 0.12)',
  lineStrong: 'rgba(141, 181, 255, 0.26)',
  ink: '#F4F7FF',
  inkMuted: '#A9B4CC',
  inkSubtle: '#7D89A3',
  accentBright: '#5B95FF',
  accentSoft: '#8DB5FF',
  star: '#FFC24B',
}

const includes = [
  'Designed around calls and WhatsApps',
  'Works properly on every phone',
  'Google Business Profile set up',
  'Your domain connected and live',
  'Search-ready from day one',
  'Live in about two weeks',
]

const logo = `<svg width="40" height="40" viewBox="6.2 6 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.6 20.2 22.4 24.6" stroke="${C.accentBright}" stroke-width="3" stroke-linecap="round"/>
  <path d="M11 23.5V8.5h5.25a4.5 4.5 0 0 1 0 9H11" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
const star = `<svg width="22" height="22" viewBox="0 0 24 24" fill="${C.star}"><path d="M12 2l2.9 6.3 6.8.8-5 4.7 1.3 6.8L12 17.3 5.9 20.6l1.4-6.8-5-4.7 6.8-.8z"/></svg>`

function html({ hole, shotUri, h1, layout, site }) {
  return `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: ${W}px; height: ${H}px; overflow: hidden;
    background: ${hole ? 'transparent' : C.page};
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
  }
  .bg { position: absolute; inset: 0; background: ${hole ? 'transparent' : C.page}; }
  .glow {
    position: absolute; top: -260px; right: -200px; width: 900px; height: 900px; border-radius: 50%;
    background: radial-gradient(circle, rgba(61,126,255,${hole ? 0 : 0.3}) 0%, rgba(61,126,255,${hole ? 0 : 0.1}) 44%, transparent 70%);
  }
  .row { position: absolute; left: ${PAD}px; right: ${PAD}px; display: flex; align-items: center; gap: 22px; }
  .row .rating { margin-left: auto; }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand .name { font-size: 25px; font-weight: 800; letter-spacing: -0.02em; color: ${C.ink}; }
  .wa { font-size: 23px; font-weight: 700; color: ${C.accentSoft}; white-space: nowrap; }

  .head { position: absolute; left: ${PAD}px; right: ${PAD}px; top: 118px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
  h1 { font-size: 62px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.06; color: ${C.ink}; }
  .price .from { font-size: 19px; font-weight: 600; color: ${C.inkSubtle}; letter-spacing: 0.08em; text-align: right; }
  .price .amt { font-size: 68px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; color: ${C.ink}; }

  .bar {
    position: absolute; left: ${GEO.package.x}px; top: ${BAR_Y}px; width: ${GEO.package.w}px; height: ${BAR_H}px;
    display: flex; align-items: center; gap: 7px; padding: 0 15px;
    background: ${C.surface2}; border: 1px solid ${C.lineStrong}; border-bottom: 1px solid ${C.line};
    border-radius: 16px 16px 0 0;
  }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(141,181,255,0.22); }
  .url { margin-left: 12px; font-size: 16px; font-weight: 500; color: ${C.inkSubtle}; }
  .win {
    position: absolute; left: ${GEO.package.x}px; top: ${GEO.package.y}px; width: ${GEO.package.w}px; height: ${GEO.package.h}px;
    overflow: hidden; border: 1px solid ${C.lineStrong}; border-top: none; border-radius: 0 0 16px 16px;
    background: ${hole ? 'transparent' : '#000'};
  }
  .win img { display: block; width: 100%; }

  .list {
    position: absolute; left: ${PAD}px; right: ${PAD}px; top: ${GEO.package.y + GEO.package.h + 32}px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 14px 24px;
  }
  .list div { display: flex; align-items: flex-start; gap: 10px; font-size: 23px; font-weight: 500; line-height: 1.3; color: ${C.inkMuted}; }
  .list span { flex: none; margin-top: 3px; color: ${C.accentBright}; font-weight: 800; }

  /* A filled band, not grey text. This is the offer -- it was the quietest
     thing on the ad and it is the reason anybody would message him. */
  .offer {
    position: absolute; padding: 24px 30px; border-radius: 20px;
    background: #2A62F4; box-shadow: 0 20px 55px rgba(42,98,244,0.4);
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
  }
  /* Package: full width, straight under the headline. */
  .offer.pkg { left: ${PAD}px; right: ${PAD}px; top: 396px; }
  /* Phone: it lives in the text column, so it stacks rather than sitting
     beside a pill it has no room for. */
  .offer.ph {
    left: ${PAD}px; width: 530px; top: 600px;
    flex-direction: column; align-items: flex-start; gap: 16px;
  }
  .offer.ph .big { font-size: 27px; line-height: 1.2; }
  .offer.ph .small { font-size: 19px; }
  .offer .big { font-size: 30px; font-weight: 800; letter-spacing: -0.02em; color: #FFFFFF; }
  .offer .small { margin-top: 6px; font-size: 20px; font-weight: 500; color: rgba(255,255,255,0.82); }
  .offer .free {
    flex: none; white-space: nowrap; padding: 12px 22px; border-radius: 999px; background: #FFFFFF;
    font-size: 22px; font-weight: 800; letter-spacing: 0.04em; color: #2A62F4;
  }
  h1 em { font-style: normal; color: ${C.accentSoft}; }
  .kicker {
    margin-bottom: 16px; font-size: 21px; font-weight: 800;
    letter-spacing: 0.14em; color: ${C.accentSoft};
  }

  /* Phone layout: bold type on the left, one device on the right. */
  .hook { position: absolute; left: ${PAD}px; top: 168px; width: 530px; }
  .hook h1 { font-size: 66px; line-height: 1.05; }
  .hook .sub { margin-top: 28px; font-size: 27px; font-weight: 600; line-height: 1.4; color: ${C.accentSoft}; }
  .hook .where { margin-top: 26px; font-size: 22px; font-weight: 600; color: ${C.inkSubtle}; }
  .phone {
    position: absolute; left: ${GEO.phone.x - 14}px; top: ${GEO.phone.y - 14}px;
    width: ${GEO.phone.w + 28}px; height: ${GEO.phone.h + 28}px;
    border-radius: 48px; background: transparent; border: 14px solid #05070E; /* a border, not a filled block: a filled one covers the hole the video shows through */
    box-shadow: 0 40px 90px rgba(0,0,0,0.6);
  }
  .screen {
    position: absolute; left: ${GEO.phone.x}px; top: ${GEO.phone.y}px;
    width: ${GEO.phone.w}px; height: ${GEO.phone.h}px;
    overflow: hidden; border-radius: 36px; background: ${hole ? 'transparent' : '#000'};
  }
  .screen img { display: block; width: 100%; }
  .rating { display: flex; align-items: center; gap: 7px; font-size: 21px; font-weight: 700; color: ${C.ink}; }
</style></head>
<body>
  <div class="bg"></div><div class="glow"></div>
  <div class="row" style="top:${PAD}px">
    <div class="brand">${logo}<span class="name">Roland Web Design</span></div>
    <span class="rating">${star} 5.0 on Google</span>
    <span class="wa">WhatsApp 064 070 3335</span>
  </div>
  ${
    layout === 'phone'
      ? `
  <div class="hook">
    <div class="kicker">WEBSITE DESIGN &middot; ALBERTON</div>
    <h1>${h1}</h1>
    <p class="sub">So I build your whole website first, and you decide once you have seen it.</p>
    <p class="where">Websites from R5 000 &middot; Alberton, Gauteng</p>
  </div>
  <div class="phone"></div>
  <div class="screen">${hole ? '' : `<img src="${shotUri}" alt="">`}</div>`
      : `
  <div class="head">
    <div><div class="kicker">WEBSITE DESIGN &middot; ALBERTON</div><h1>${h1}</h1></div>
    <div class="price"><div class="from">FROM</div><div class="amt">R5 000</div></div>
  </div>
  <div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">${site.domain}</span></div>
  <div class="win">${hole ? '' : `<img src="${shotUri}" alt="">`}</div>
  <div class="list">${includes.map((i) => `<div><span>&check;</span>${i}</div>`).join('')}</div>`
  }
  <div class="offer ${layout === 'phone' ? 'ph' : 'pkg'}">
    <div>
      <div class="big">I build your website before you pay</div>
      <div class="small">No upfront costs &mdash; you pay once you see what you get</div>
    </div>
    <span class="free">NO DEPOSIT</span>
  </div>
</body></html>`
}

function run(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(ffmpegPath, args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(err.slice(-1500)))))
  })
}

const outDir = path.join(root, 'social-posts/ads')
await mkdir(outDir, { recursive: true })

const shots = {}
for (const key of Object.keys(SITES)) {
  const buf = await readFile(path.join(root, SITES[key].image))
  shots[key] = `data:image/webp;base64,${buf.toString('base64')}`
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 })

for (const variant of variants) {
  for (const hole of [true, false]) {
    const site = SITES[variant.site]
    await page.setContent(
      html({ hole, shotUri: shots[variant.site], h1: variant.h1, layout: variant.layout, site }),
      { waitUntil: 'load', timeout: 60000 },
    )
    await page.evaluate(() => document.fonts.ready)
    if (!(await page.evaluate(() => document.fonts.check('800 62px "Plus Jakarta Sans"'))))
      throw new Error('Plus Jakarta Sans did not load')
    // The still is the static ad: one layout, two outputs, so the two cannot
    // drift the way a second copy of a template always does.
    const name = hole ? `${variant.slug}-surround.png` : `${variant.slug}-still.png`
    await writeFile(path.join(outDir, name), await page.screenshot({ type: 'png', omitBackground: hole }))
    console.log(`  ${name}`)
  }
}
await browser.close()

for (const variant of variants) {
  const g = GEO[variant.layout]
  const pan = `(ih-${g.h})*clip((t-${HOLD})/${SCROLL},0,1)`
  const surround = path.join(outDir, `${variant.slug}-surround.png`)
  const out = path.join(outDir, `${variant.slug}-video.mp4`)
  await run([
    '-y',
    '-loop', '1', '-i', path.join(root, SITES[variant.site].image),
    '-loop', '1', '-i', surround,
    '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
    '-filter_complex',
    [
      `color=c=0x060A14:s=${W}x${H}:r=${FPS}:d=${TOTAL}[bg]`,
      `[0:v]scale=${g.w}:-2,crop=${g.w}:${g.h}:0:'${pan}'[pan]`,
      `[bg][pan]overlay=${g.x}:${g.y}[base]`,
      `[base][1:v]overlay=0:0,format=yuv420p[v]`,
    ].join(';'),
    '-map', '[v]', '-map', '2:a',
    '-t', String(TOTAL),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
    '-r', String(FPS), '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-shortest',
    '-movflags', '+faststart',
    out,
  ])

  const { size } = await stat(out)
  console.log(`  ${variant.slug}-video.mp4  ${(size / 1024 / 1024).toFixed(1)} MB, ${TOTAL}s, ${W}x${H}`)
}
