// Ad creative, as opposed to the portfolio cards.
//
// The project cards show the work to someone who already knows who Roland is.
// These have to stop a stranger: offer first, proof second, almost no copy,
// because they are read at thumb speed in a feed rather than studied.
//
//   node scripts/make-ad-creative.mjs
//
// Output: social-posts/ads/

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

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

const logo = (s) => `<svg width="${s}" height="${s}" viewBox="6.2 6 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18.6 20.2 22.4 24.6" stroke="${C.accentBright}" stroke-width="3" stroke-linecap="round"/>
  <path d="M11 23.5V8.5h5.25a4.5 4.5 0 0 1 0 9H11" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

const star = `<svg width="26" height="26" viewBox="0 0 24 24" fill="${C.star}"><path d="M12 2l2.9 6.3 6.8.8-5 4.7 1.3 6.8L12 17.3 5.9 20.6l1.4-6.8-5-4.7 6.8-.8z"/></svg>`

const shell = (w, h, pad, body) => `<!doctype html>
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
  .stage { position: relative; width: 100%; height: 100%; padding: ${pad}px; display: flex; flex-direction: column; }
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
  .foot { position: relative; }
  .proof { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
  .proof .item { display: flex; align-items: center; gap: 9px; font-size: 24px; font-weight: 600; color: ${C.ink}; }
  .dot { width: 5px; height: 5px; border-radius: 50%; background: ${C.lineStrong}; }
  .cta {
    margin-top: 30px; display: inline-flex; align-items: center; padding: 22px 34px; border-radius: 999px;
    font-size: 27px; font-weight: 700; letter-spacing: -0.01em; color: #FFFFFF;
    background: #2A62F4; box-shadow: 0 18px 50px rgba(42,98,244,0.35);
  }
</style></head>
<body><div class="stage">
  <div class="glow"></div><div class="glow-2"></div>
  ${body}
</div></body></html>`

// ── The offer ────────────────────────────────────────────────────────────
const offer = (h) => `
  <div class="brand">${logo(44)}<span class="name">Roland Web Design</span></div>
  <div class="mid">
    <h1 style="font-size:${h > 1100 ? 92 : 80}px;font-weight:800;letter-spacing:-0.035em;line-height:1.04;color:${C.ink}">
      I'll design your<br>new homepage.<br><span style="color:${C.accentSoft}">Free.</span>
    </h1>
    <p style="margin-top:26px;font-size:29px;font-weight:500;line-height:1.42;color:${C.inkMuted};max-width:24ch">
      See it before you pay a cent. If you don't love it, you owe me nothing.
    </p>
  </div>
  <div class="foot">
    <div class="proof">
      <span class="item">${star} 5.0 on Google</span><span class="dot"></span><span class="item">5 live client sites</span>
    </div>
    <div class="cta">rolandwebdesign.co.za</div>
  </div>`

// ── Published prices ─────────────────────────────────────────────────────
// The numbers are the creative. No competitor locally publishes theirs, and
// a price people cannot afford filters them out before they waste his time.
const rows = [
  ['R3 500', 'One-page website'],
  ['R7 500', 'Business website'],
  ['R15 000', 'Online store'],
]
const price = (h) => `
  <div class="brand">${logo(44)}<span class="name">Roland Web Design</span></div>
  <div class="mid">
    <h1 style="font-size:${h > 1100 ? 60 : 54}px;font-weight:800;letter-spacing:-0.03em;line-height:1.1;color:${C.ink};max-width:17ch">
      Most web designers won't tell you what a website costs.
    </h1>
    <div style="margin-top:${h > 1100 ? 54 : 44}px;display:flex;flex-direction:column;gap:${h > 1100 ? 22 : 18}px">
      ${rows
        .map(
          ([amount, label]) => `
      <div style="display:flex;align-items:baseline;gap:22px;border-top:1px solid ${C.lineStrong};padding-top:${h > 1100 ? 20 : 16}px">
        <span style="font-size:${h > 1100 ? 58 : 50}px;font-weight:800;letter-spacing:-0.03em;color:${C.accentSoft};min-width:${h > 1100 ? 230 : 200}px">${amount}</span>
        <span style="font-size:${h > 1100 ? 30 : 27}px;font-weight:500;color:${C.inkMuted}">${label}</span>
      </div>`,
        )
        .join('')}
    </div>
  </div>
  <div class="foot">
    <p style="font-size:26px;font-weight:600;color:${C.ink};margin-bottom:6px">Free homepage design first.</p>
    <p style="font-size:24px;font-weight:500;color:${C.inkSubtle}">You see it before you pay anything.</p>
    <div class="cta">rolandwebdesign.co.za</div>
  </div>`

// ── Reel end card ────────────────────────────────────────────────────────
// Three seconds on the end of a scroll-through turns a portfolio piece into
// an ad: the site does the showing, this does the asking.
const endcard = () => `
  <div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:34px">
    <div class="brand" style="justify-content:center">${logo(58)}<span class="name" style="font-size:36px">Roland Web Design</span></div>
    <h1 style="font-size:84px;font-weight:800;letter-spacing:-0.035em;line-height:1.06;color:${C.ink}">
      Want one<br>like this?<br><span style="color:${C.accentSoft}">Yours free first.</span>
    </h1>
    <p style="font-size:32px;font-weight:500;line-height:1.4;color:${C.inkMuted};max-width:20ch">
      I design your homepage before you pay a cent.
    </p>
    <div class="cta" style="margin-top:14px;font-size:32px;padding:26px 42px">rolandwebdesign.co.za</div>
  </div>`

// ── Hooks ────────────────────────────────────────────────────────────────
// An offer reads as selling and the eye slides off it. These are
// observations instead: true, recognisable, and not usually said out loud.
// Deliberately only two lines of type -- the elaboration belongs in the ad's
// primary text, where it costs nothing, rather than on the image, where
// heavy text overlay gets throttled on delivery.
//
// Built for Click to WhatsApp, which is why the call to action is a number
// and not a domain. His whole sales process already runs on WhatsApp, and a
// form is friction a dealership owner will not bother with at 8pm.
const hooks = [
  {
    slug: 'hook-bakkie',
    punch: "You wouldn't buy a bakkie<br>without driving it.",
    turn: 'So why pay a deposit for a website you haven’t seen?',
  },
  {
    slug: 'hook-apology',
    punch: '“Sorry, the site’s<br>a bit old.”',
    turn: 'If you have ever typed that before sending someone your link, that is the problem.',
  },
  {
    slug: 'hook-filter',
    punch: 'If your website works,<br>don’t message me.',
    turn: 'If you are embarrassed to send the link, do.',
  },
]

const hook = (h) => (height) => `
  <div class="brand">${logo(44)}<span class="name">Roland Web Design</span></div>
  <div class="mid">
    <h1 style="font-size:${height > 1100 ? 74 : 64}px;font-weight:800;letter-spacing:-0.035em;line-height:1.08;color:${C.ink}">
      ${h.punch}
    </h1>
    <p style="margin-top:30px;font-size:${height > 1100 ? 34 : 30}px;font-weight:600;line-height:1.36;color:${C.accentSoft};max-width:22ch">
      ${h.turn}
    </p>
  </div>
  <div class="foot">
    <div class="proof">
      <span class="item">${star} 5.0 on Google</span><span class="dot"></span><span class="item">5 live client sites</span>
    </div>
    <div class="cta">WhatsApp 064 070 3335</div>
  </div>`


// ── The package ad ───────────────────────────────────────────────────────
// Built after looking at what South African web design ads actually do: a
// device showing a real site, a list of what you get, the price visible, and
// a phone number you can read. The minimal poster版 has none of that, and in
// this market an ad is expected to do the explaining.
//
// What it deliberately does NOT copy from those ads: clip art, five typefaces,
// and a giant "EVERYTHING INCLUDED R3000" starburst. Two of his five reviews
// already lead with how cheap he is, and that is the positioning to climb out
// of, not lean into.
const includes = [
  'Designed around calls and WhatsApps',
  'Works properly on every phone',
  'Google Business Profile set up',
  'Your domain connected and live',
  'Search-ready from day one',
  'Live in about two weeks',
]

const pkg = (shotUri) => (height) => `
  <div style="position:relative;display:flex;align-items:center;justify-content:space-between;gap:20px">
    <div class="brand">${logo(40)}<span class="name" style="font-size:25px">Roland Web Design</span></div>
    <span style="font-size:23px;font-weight:700;color:${C.accentSoft};white-space:nowrap">WhatsApp 064 070 3335</span>
  </div>

  <div style="position:relative;margin-top:${height > 1100 ? 40 : 28}px;display:flex;align-items:flex-end;justify-content:space-between;gap:26px">
    <h1 style="font-size:${height > 1100 ? 62 : 54}px;font-weight:800;letter-spacing:-0.035em;line-height:1.06;color:${C.ink}">
      A website that<br>brings you<br><span style="color:${C.accentSoft}">more calls.</span>
    </h1>
    <div style="flex:none;text-align:right">
      <div style="font-size:19px;font-weight:600;color:${C.inkSubtle};letter-spacing:0.08em">FROM</div>
      <div style="font-size:${height > 1100 ? 68 : 58}px;font-weight:800;letter-spacing:-0.03em;line-height:1;color:${C.ink}">R3 500</div>
    </div>
  </div>

  <div style="position:relative;margin-top:${height > 1100 ? 34 : 24}px;border:1px solid ${C.lineStrong};border-radius:16px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,0.5)">
    <div style="height:38px;display:flex;align-items:center;gap:7px;padding:0 15px;background:${C.surface2};border-bottom:1px solid ${C.line}">
      <span style="width:9px;height:9px;border-radius:50%;background:rgba(141,181,255,0.22)"></span>
      <span style="width:9px;height:9px;border-radius:50%;background:rgba(141,181,255,0.22)"></span>
      <span style="width:9px;height:9px;border-radius:50%;background:rgba(141,181,255,0.22)"></span>
      <span style="margin-left:12px;font-size:16px;font-weight:500;color:${C.inkSubtle}">karammotors.co.za</span>
    </div>
    <img src="${shotUri}" style="display:block;width:100%;height:${height > 1100 ? 580 : 400}px;object-fit:cover;object-position:top center" alt="">
  </div>

  <div style="position:relative;margin-top:${height > 1100 ? 30 : 22}px;display:grid;grid-template-columns:1fr 1fr;gap:${height > 1100 ? 14 : 10}px 24px">
    ${includes
      .map(
        (item) => `
    <div style="display:flex;align-items:flex-start;gap:10px;font-size:${height > 1100 ? 23 : 20}px;font-weight:500;line-height:1.3;color:${C.inkMuted}">
      <span style="flex:none;margin-top:3px;color:${C.accentBright};font-weight:800">&check;</span>${item}
    </div>`,
      )
      .join('')}
  </div>

  <div style="position:relative;margin-top:auto;padding-top:${height > 1100 ? 28 : 20}px;display:flex;align-items:center;justify-content:space-between;gap:20px;border-top:1px solid ${C.lineStrong}">
    <div>
      <div style="font-size:${height > 1100 ? 29 : 25}px;font-weight:800;color:${C.ink}">I design your homepage first. Free.</div>
      <div style="margin-top:5px;font-size:${height > 1100 ? 22 : 19}px;font-weight:500;color:${C.inkSubtle}">You see it before you pay anything.</div>
    </div>
    <span style="flex:none;display:flex;align-items:center;gap:8px;font-size:21px;font-weight:600;color:${C.ink}">${star} 5.0</span>
  </div>`

const shot = await readFile(path.join(root, 'public/work/karam-motors.webp'))
const shotUri = `data:image/webp;base64,${shot.toString('base64')}`

const jobs = [
  { slug: 'offer-square', w: 1080, h: 1080, pad: 76, body: offer },
  { slug: 'offer-portrait', w: 1080, h: 1350, pad: 76, body: offer },
  { slug: 'price-square', w: 1080, h: 1080, pad: 76, body: price },
  { slug: 'price-portrait', w: 1080, h: 1350, pad: 76, body: price },
  { slug: 'reel-endcard', w: 1080, h: 1920, pad: 90, body: endcard },
  { slug: 'package-portrait', w: 1080, h: 1350, pad: 60, body: pkg(shotUri) },
  { slug: 'package-square', w: 1080, h: 1080, pad: 56, body: pkg(shotUri) },
  ...hooks.flatMap((h) => [
    { slug: `${h.slug}-portrait`, w: 1080, h: 1350, pad: 76, body: hook(h) },
    { slug: `${h.slug}-square`, w: 1080, h: 1080, pad: 76, body: hook(h) },
  ]),
]

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })
const page = await browser.newPage()
const outDir = path.join(root, 'social-posts/ads')
await mkdir(outDir, { recursive: true })

for (const job of jobs) {
  await page.setViewport({ width: job.w, height: job.h, deviceScaleFactor: 1 })
  await page.setContent(shell(job.w, job.h, job.pad, job.body(job.h)), { waitUntil: 'load', timeout: 60000 })
  await page.evaluate(() => document.fonts.ready)
  if (!(await page.evaluate(() => document.fonts.check('800 60px "Plus Jakarta Sans"'))))
    throw new Error('Plus Jakarta Sans did not load')

  // Catch copy that has overrun the frame rather than shipping it clipped.
  // Measured off the content, not scrollHeight: the glows are positioned
  // outside the frame on purpose and would read as a 340px overflow.
  const overflow = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.brand, .mid, .foot, h1, p, .cta')]
    const bottom = Math.max(...els.map((e) => e.getBoundingClientRect().bottom))
    return Math.round(bottom - window.innerHeight)
  })
  if (overflow > 2) throw new Error(`${job.slug}: content overflows the frame by ${overflow}px`)

  await writeFile(path.join(outDir, `${job.slug}.png`), await page.screenshot({ type: 'png' }))
  console.log(`  ${job.slug}.png  ${job.w}x${job.h}`)
}

await browser.close()
console.log(`\n${jobs.length} creatives in social-posts/ads/`)
