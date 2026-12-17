// ─────────────────────────────────────────────────────────────────────────
//  SITE CONTENT: edit your copy, projects and services here.
//  Anything marked PLACEHOLDER should be replaced before the site goes live.
// ─────────────────────────────────────────────────────────────────────────
import {
  ChartLineUpIcon,
  ChatsCircleIcon,
  CodeIcon,
  DeviceMobileIcon,
  EyeIcon,
  LightningIcon,
  MagicWandIcon,
  MegaphoneIcon,
  PenNibIcon,
  ShieldCheckIcon,
  ShoppingBagOpenIcon,
  StackIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'

export const site = {
  name: 'Roland', // the wordmark in the navbar and footer
  businessName: 'Roland Web Design', // the trading name, used in the page title and copyright
  url: 'https://rolandwebdesign.co.za',
  role: 'Designer & Developer',
  // Google Workspace mailbox, live since 2026-11-23. SPF, DKIM and DMARC all verified passing.
  // roland@ rather than info@ or hello@: it is a one-man business and people reply to a person.
  email: 'roland@rolandwebdesign.co.za',
  whatsapp: {
    display: '+27 64 070 3335',
    number: '27640703335', // international format (27 + number without the leading 0) for wa.me links
    message: 'Hi Roland, I’d like to chat about a website.', // pre-filled when a visitor opens the chat
  },
  location: 'Alberton, Johannesburg, South Africa',
  availability: 'Available for projects',
  responseTime: 'I reply within one business day (SAST / GMT+2)',
  // Paste a free Web3Forms access key (https://web3forms.com) to receive form
  // submissions straight to your inbox. Leave it empty and the contact form
  // opens the visitor's email app with their message ready to send instead.
  web3formsKey: '60d39be2-defb-43fa-b8e7-c80478d06a75',
}

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`

// The main call to action, used in the navbar, hero and throughout the page.
export const mainCta = { label: 'See It Before You Pay', href: '/contact/' }

// Add a full URL to show a profile in the Contact section and footer.
// An empty href is skipped, so a profile only appears once it has something on it.
// Facebook leads because it is the one that matters here: Roland's buyers are on it,
// and a Page is required to run Meta ads for his own business. GitHub was dropped --
// it signals to developers, and he sells to business owners.
export const socials: { label: 'Facebook' | 'Instagram' | 'LinkedIn'; href: string }[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/rolandwebdesign.za' },
  { label: 'Instagram', href: 'https://www.instagram.com/rolandwebdesign.za' },
  // LinkedIn is not set up yet. An empty href is filtered out, so it stays hidden.
  { label: 'LinkedIn', href: '' },
]

// Written to describe what this site actually does, not a downloaded template.
// If anything here stops being true -- a tracking pixel, analytics, a mailing
// list -- this page has to change in the same commit that adds it. A policy
// that lags the tracking is the failure that matters under POPIA.
export const privacyUpdated = '1 December 2026'

export const privacySections: { title: string; body: string[] }[] = [
  {
    title: 'Who I am',
    body: [
      'Roland Web Design is a one-person business run by Roland van Tonder from Alberton, Johannesburg. I am the person responsible for any information this site collects, and the person you deal with about it.',
      'Email roland@rolandwebdesign.co.za or WhatsApp +27 64 070 3335.',
    ],
  },
  {
    title: 'What this covers',
    body: [
      'This policy covers rolandwebdesign.co.za. It does not cover the websites I have built for clients, each of which is run by that business and has its own arrangements.',
    ],
  },
  {
    title: 'What I collect',
    body: [
      'Only what you type into one of two forms, and nothing else. There is no account to create, no login, and no mailing list.',
      'The enquiry form asks for your name, your business name and your email address, and optionally a phone number and your current website, along with whatever you write in the message.',
      'The testimonial form asks for your name, your business, your role and your words, plus a tick to confirm you are happy for them to be published.',
    ],
  },
  {
    title: 'How the forms work',
    body: [
      'Both forms are delivered by Web3Forms, which passes the submission to my inbox and does not use it for anything else. My email is Google Workspace, so Google host the message once it arrives, as they would any email.',
    ],
  },
  {
    title: 'Why I keep it, and for how long',
    body: [
      'To reply to you and, if we work together, to do the work. That is the only reason.',
      'Enquiries stay in my inbox while we are in contact and for a reasonable period afterwards, because people often come back months later. Ask me to delete yours and I will, without asking why.',
      'A testimonial stays on the site until you tell me to take it down. Published quotes are shown word for word, exactly as submitted.',
    ],
  },
  {
    title: 'Who else sees it',
    body: [
      'Nobody. I do not sell, rent or share anything you send me. The only other parties involved are Web3Forms and Google, described above, and they act on my instructions rather than their own.',
    ],
  },
  {
    title: 'Cookies and tracking',
    body: [
      'This site runs the Meta Pixel, which is Facebook and Instagram advertising measurement. It sets cookies and tells Meta that a browser visited this site, and separately that a preview request was submitted. I use it to see which of my adverts actually produce enquiries rather than clicks, and to avoid showing adverts to people who have already been in touch.',
      'It does not send Meta anything you typed. Your name, your email address and your message go to my inbox and nowhere else.',
      'If you would rather not be measured this way, a browser content blocker stops it, and so does opting out of interest-based advertising in your Facebook or Instagram settings. Nothing on this site stops working if you do.',
      'There are no other trackers. No Google Analytics, no advertising networks, nothing sold on to anybody.',
      'The site is hosted on GitHub Pages. Like every web host, their servers keep ordinary request logs that include IP addresses, for security and reliability. I do not have access to those logs and do not use them.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      'Under the Protection of Personal Information Act you may ask me what I hold about you, ask me to correct it, ask me to delete it, or object to my holding it at all. Email me and I will do it.',
      'If you are unhappy with how I have handled your information, you can complain to the Information Regulator of South Africa.',
    ],
  },
  {
    title: 'Changes to this page',
    body: [
      'The date at the top is the last time anything here changed. If I ever add anything else that measures or tracks you, this page will say so in the same breath, not afterwards.',
    ],
  },
]

// Root-absolute so they also work from /services/... and /work/... pages
export const navLinks = [
  { label: 'Work', href: '/work/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Services', href: '/services/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
]

export const hero = {
  badge: 'Available for new projects',
  title: 'Websites That Bring You',
  titleAccent: 'More Calls & Enquiries',
  primaryCta: { label: 'See your site before you pay', href: '/#contact' }, // stays an anchor: the form is on the homepage too
  blurb:
    'I design and build fast, modern websites for growing businesses — and I build yours before you pay a cent, so you see the whole thing before you decide.',
}

// ── Work ─────────────────────────────────────────────────────────────────
// Websites Roland designed and built. `image` is a full-page screenshot in
// /public/work/: the card shows the top of it and scrolls through it on hover.
// status 'client' = a paying client; 'concept' = a redesign pitched to the business.
// Add `testimonial` once the client gives you a quote.
export type Project = {
  title: string
  category: string
  status: 'client' | 'concept'
  description: string
  highlights: string[]
  url: string
  image: string
  /** Slug of a case study page under /work/<slug>/ */
  caseStudy?: string
  /** `source` credits a review quoted from elsewhere, e.g. 'Google review'.
   *  Leave it off for one sent straight to Roland through /testimonial/. */
  testimonial?: { quote: string; name: string; role: string; source?: string }
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Roon Architects',
    caseStudy: 'architect-website',
    category: 'Architecture practice · Paternoster',
    status: 'client',
    description:
      'A bilingual portfolio for an architect in his fifty-first year of practice: twenty-one buildings across houses, sport and institutions — from a cottage on the Paternoster rocks to the 45 000-seat Royal Bafokeng Stadium — with a project archive, an awards timeline and WhatsApp straight to Alvin.',
    highlights: ['Project archive', 'English & Afrikaans', 'Awards timeline', 'WhatsApp enquiries'],
    url: 'https://www.roonargitektearchitects.com/',
    image: '/work/roon-architects.webp',
    featured: true,
  },
  {
    title: 'Karam Motors',
    caseStudy: 'car-dealership-website',
    category: 'Car dealership · Fourways',
    status: 'client',
    description:
      'A full website for a family-run Fourways dealership trading since 1980: every car in stock on its own page, a repayment estimator tied to real prices, finance to five lenders and a structured trade-in valuation.',
    highlights: ['Stock listings', 'Repayment estimator', 'Finance applications', 'Trade-in valuations'],
    url: 'https://karammotors.co.za/',
    image: '/work/karam-motors.webp',
    testimonial: {
      quote: 'Roland did a great job with my website, also very reasonably priced. highly recommend.',
      name: 'Greg Karam',
      role: 'Karam Motors, Fourways',
      source: 'Google review',
    },
    featured: true,
  },
  {
    title: 'Bokkoms',
    caseStudy: 'guest-house-website',
    category: 'Self-catering guesthouse · Paternoster',
    status: 'client',
    description:
      'A direct-booking website for a two-bedroom self-catering guesthouse in Paternoster: live availability, rooms and rates, a guide to the village and Bekbaai beach, and WhatsApp for everything guests ask before they book.',
    highlights: ['Live availability', 'Direct booking', 'Booking.com rating', 'WhatsApp enquiries'],
    url: 'https://stayatbokkomsinpaternoster.com/',
    image: '/work/bokkoms.webp',
    testimonial: {
      quote:
        'Our brand new website designed by Roland came with very little effort from our side. He made it easy was flexible when I requested access to do some edits myself. Very affordable and it looks so much more professional than my previous dated site. Thank you Roland. Really appreciate your contribution to our small business.',
      name: 'Amanda',
      role: 'Bokkoms Self-Catering, Paternoster',
      source: 'Google review',
    },
    featured: true,
  },
  {
    title: 'Flexi Travel & Safari',
    caseStudy: 'safari-travel-website',
    category: 'Safari & travel · Spain and South Africa',
    status: 'client',
    description:
      'A website for a travel company serving two opposite markets from one brand: African safaris sold to Europe and America, and European holidays sold to Southern Africa on a twelve-month payment plan.',
    highlights: ['Two audiences', 'Signature itineraries', 'Monthly payment plans', 'Travel guides'],
    url: 'https://flexitravelandsafari.com/',
    image: '/work/flexi-travel-safari.webp',
    featured: true,
  },
  {
    title: 'LIFTR Co',
    caseStudy: 'liftr-co',
    category: 'Crane hire · Nationwide',
    status: 'client',
    description:
      'A full website for a nationwide crane hire and lifting company: mobile and spider crane hire, glass and steel installations, access equipment, a gallery of completed lifts and a plant-for-sale listing — with WhatsApp quoting on every page.',
    highlights: ['Service pages', 'Lift gallery', 'Equipment for sale', 'WhatsApp quotes'],
    url: 'https://liftrco.co.za/',
    image: '/work/liftr.webp',
    testimonial: {
      quote:
        'Working with Roland on the LIFTR site was an absolute breeze. He is responsive, proactive, and brought great creative and technical ideas to the table that made our site stand out. If you need a reliable web designer who delivers high-quality work on time, Roland is your guy.',
      name: 'Daron Medcalf',
      role: 'Owner, LIFTR Co',
      source: 'Google review',
    },
    featured: true,
  },
  {
    title: 'Flexi Tours',
    caseStudy: 'flexi-tours',
    category: 'Tour operator · Cape Town',
    status: 'client',
    description:
      'A complete redesign for a Cape Town tour company: day tours, safaris, multi-day packages, airport transfers and travel guides, with a WhatsApp enquiry always one tap away.',
    highlights: ['Tour catalogue', 'Transfer pricing', 'Travel guides', 'WhatsApp booking'],
    url: 'https://flexi-tours.co.za/',
    image: '/work/flexitours.webp',
    testimonial: {
      quote: 'Fantastic to work with, very good attention to detail and got the job done better than expected.',
      name: 'George',
      role: 'Manager, Flexi Tours',
    },
    featured: true,
  },
  {
    title: 'Drip Dry Plumbing',
    caseStudy: 'emergency-plumber-website',
    category: 'Plumbing · Roodepoort',
    status: 'concept',
    description:
      'A trust-first concept for a family-run plumbing business, built around 24-hour call-outs, clear services and one-tap calls.',
    highlights: ['24h call-outs', 'Click-to-call', 'Reviews'],
    url: 'https://rolandvtonder.github.io/Dripdryplumbing-web-demo/index.html',
    image: '/work/dripdry-plumbing.webp',
  },
  {
    title: 'Sure Penzance Travel',
    caseStudy: 'travel-agency-website',
    category: 'Travel agency · Alberton',
    status: 'concept',
    description:
      'A modern concept for an established travel agency, with a full-screen destination slideshow, hand-picked holiday specials and business travel services.',
    highlights: ['Destination slideshow', 'Holiday specials', 'Corporate travel'],
    url: 'https://rolandvtonder.github.io/Sure-Travel-web-demo/',
    image: '/work/sure-travel.webp',
  },
  {
    title: 'Flexi Hire',
    caseStudy: 'event-hire-website',
    category: 'Event hire · Centurion',
    status: 'concept',
    description:
      'A concept for a tent and events furniture hire company, showcasing its hire ranges and ready-made seating packages with quick WhatsApp quotes.',
    highlights: ['Hire catalogue', 'Package pricing', 'WhatsApp quotes'],
    url: 'https://rolandvtonder.github.io/Flexihire-demo-web/',
    image: '/work/flexihire.webp',
  },
  {
    title: 'Lara Travel',
    caseStudy: 'corporate-travel-website',
    category: 'Travel agency · Johannesburg',
    status: 'concept',
    description:
      'A bold concept for a Johannesburg travel agency covering corporate, group and leisure travel, with destination guides, team profiles and Google reviews.',
    highlights: ['Destination guides', 'Team profiles', 'Reviews'],
    url: 'https://rolandvtonder.github.io/Lara-Travel-demo-web/',
    image: '/work/lara-travel.webp',
  },
  {
    title: 'JPM Plumbing & Electrical',
    caseStudy: 'plumbing-electrical-website',
    category: 'Plumbing & electrical · Johannesburg',
    status: 'concept',
    description:
      'A lead-generating concept for a plumbing and electrical team, with services, before-and-after projects, service areas, FAQs and a quote request form.',
    highlights: ['Quote form', 'Before & after', 'FAQ'],
    url: 'https://rolandvtonder.github.io/JPM-Plumbing-web-demo/',
    image: '/work/jpm-plumbing.webp',
  },
  {
    title: 'Travel Delight',
    caseStudy: 'group-travel-website',
    category: 'Group travel · Johannesburg',
    status: 'concept',
    description:
      'A cinematic concept for a group travel specialist that plans choir, school and family tours, with featured journeys, a destinations map and trip galleries.',
    highlights: ['Group tours', 'Destinations map', 'Photo galleries'],
    url: 'https://rolandvtonder.github.io/Travel-Delight-web-demo/',
    image: '/work/travel-delight.webp',
  },
]

// ── How it works ─────────────────────────────────────────────────────────
export const processSteps = [
  {
    title: 'I build it first',
    text: 'Tell me about your business and I build your website. No deposit, no obligation, nothing to sign.',
    badge: 'No deposit',
  },
  {
    title: 'See it and refine',
    text: 'You look at the real site, not a mockup, and we fine-tune it together until it feels right.',
  },
  {
    title: 'Launch',
    text: 'I connect your domain, set up hosting and get you ready for Google, then take your new site live.',
  },
  {
    title: 'Ongoing support',
    text: 'Need a change later? Just email or WhatsApp me. Optional care plans keep everything updated and secure.',
  },
]

// ── Services ─────────────────────────────────────────────────────────────
// `slug` links the card to its own page under /services/<slug>/ (see src/pages.ts)
export const services: { icon: Icon; title: string; description: string; tags: string[]; slug?: string }[] = [
  {
    icon: PenNibIcon,
    title: 'Web Design',
    slug: 'web-design',
    description:
      'Custom designs shaped around your brand and your customers. No templates, no cookie-cutter layouts.',
    tags: ['UI design', 'Wireframes', 'Prototypes'],
  },
  {
    icon: CodeIcon,
    title: 'Web Development',
    slug: 'web-development',
    description:
      'Hand-built, responsive websites that load fast and work beautifully on every screen size.',
    tags: ['Responsive', 'CMS', 'Integrations'],
  },
  {
    icon: DeviceMobileIcon,
    title: 'Mobile Apps',
    slug: 'mobile-apps',
    description:
      'iOS and Android apps that feel fast and natural to use, from a simple booking app to something your whole team runs on every day.',
    tags: ['iOS & Android', 'Offline-ready', 'Push notifications'],
  },
  {
    icon: StackIcon,
    title: 'Custom Software',
    slug: 'custom-software',
    description:
      'Tools built around how you actually work: dashboards, booking and quoting systems, and the jobs the off-the-shelf options get wrong.',
    tags: ['Dashboards', 'Integrations', 'Automation'],
  },
  {
    icon: ShoppingBagOpenIcon,
    title: 'E-commerce',
    slug: 'ecommerce',
    description:
      'Online stores that are easy for customers to shop and just as easy for you to manage.',
    tags: ['Product pages', 'Checkout', 'Payments'],
  },
  {
    icon: MegaphoneIcon,
    title: 'Meta Ads',
    slug: 'meta-ads',
    description:
      'Facebook and Instagram advertising run properly, with tracking that shows what actually brought the enquiry.',
    tags: ['Campaign setup', 'Pixel tracking', 'Reporting'],
  },
  {
    icon: ChartLineUpIcon,
    title: 'SEO & Performance',
    slug: 'seo',
    description:
      'Technical SEO, speed tuning and analytics, so the right people find you and stick around.',
    tags: ['On-page SEO', 'Core Web Vitals', 'Analytics'],
  },
  {
    icon: MagicWandIcon,
    title: 'Redesigns',
    description:
      'Give an outdated site a fresh start without losing the content and search rankings you’ve built.',
    tags: ['Site audit', 'Migration', 'Refresh'],
  },
  {
    icon: ShieldCheckIcon,
    title: 'Care & Hosting',
    description:
      'Updates, backups, security and small content changes, all taken care of after launch.',
    tags: ['Hosting', 'Backups', 'Support'],
  },
]

// ── Packages ─────────────────────────────────────────────────────────────
// Change the prices here and they update everywhere on the site.
// `price: null` means the card shows "Personal quote" instead of a number.
export type Package = {
  name: string
  price: number | null
  tagline: string
  includes: string[]
  /** Flags the middle card as the one most people pick. */
  popular?: boolean
  cta: { label: string; href: string }
}

export const packages: Package[] = [
  {
    name: 'Starter',
    price: 5000,
    tagline: 'A single page that does its job.',
    includes: [
      'One-page website',
      'Designed around one clear action',
      'Works on every phone and screen',
      'Contact form straight to your inbox',
      'WhatsApp button',
      'Your domain connected and live',
    ],
    cta: { label: 'Start with no deposit', href: '/contact/' },
  },
  {
    name: 'Business',
    price: 7500,
    tagline: 'The one most businesses need.',
    popular: true,
    includes: [
      'Up to five pages',
      'Everything in Starter',
      'Google Business Profile set up',
      'Search-ready: titles, sitemap, structured data',
      'Photo galleries and service pages',
      'Usually live within two weeks',
    ],
    cta: { label: 'Start with no deposit', href: '/contact/' },
  },
  {
    name: 'E-commerce',
    price: 15000,
    tagline: 'Sell online properly.',
    includes: [
      'Everything in Business',
      'Product catalogue you can manage',
      'Secure checkout with no dead ends',
      'South African payments: PayFast, Yoco, Ozow',
      'Delivery and collection options',
      'Built for Google Shopping',
    ],
    cta: { label: 'Start with no deposit', href: '/contact/' },
  },
  {
    name: 'Something else',
    price: null,
    tagline: 'Priced properly, once I understand it.',
    includes: [
      'Mobile apps for iOS and Android',
      'Custom software and dashboards',
      'Large or unusual builds',
      'Redesigns of big existing sites',
      'Booking and quoting systems',
      'A fixed quote before any work starts',
    ],
    cta: { label: 'Get a personal quote', href: '/contact/' },
  },
]

export type CareTier = {
  name: string
  price: number
  tagline: string
  includes: string[]
  /** The tier most clients should end up on. */
  recommended?: boolean
}

// Two tiers on purpose: Essentials is near-zero effort, Complete is the one
// that costs real time, so the clients who message every week pay for it.
export const carePlans: CareTier[] = [
  {
    name: 'Essentials',
    price: 650,
    tagline: 'Keeps the site up, safe and backed up.',
    includes: [
      'Hosting and domain renewal handled',
      'Weekly backups you can roll back to',
      'Security and software updates',
      'Uptime monitoring, so I know before you do',
    ],
  },
  {
    name: 'Complete',
    price: 950,
    tagline: 'All of that, plus my time when you need it.',
    recommended: true,
    includes: [
      'Everything in Essentials',
      'Content changes whenever you need them',
      'New pages, photos and prices kept current',
      'Priority on anything urgent',
    ],
  },
]

export type AdsTier = {
  name: string
  /** Management only. The ad spend is the client's and goes straight to Meta. */
  price: number
  tagline: string
  includes: string[]
  recommended?: boolean
}

/** Charged once, in the first month. Setup is 3-4x the work of a normal month. */
export const adsSetup = 3500

// Flat retainers, not a percentage of spend: 15% of a R5 000 budget is R750,
// which does not cover the work, and it would pay me to push bigger budgets.
export const adsPlans: AdsTier[] = [
  {
    name: 'Core',
    price: 3500,
    tagline: 'One campaign, run properly.',
    includes: [
      'One campaign, one audience, one goal',
      'Pixel and conversion tracking set up correctly',
      'Budget and bids managed every week',
      'New creative once a month',
      'A monthly report in plain English',
    ],
  },
  {
    name: 'Growth',
    price: 6000,
    tagline: 'More campaigns, more creative, retargeting.',
    recommended: true,
    includes: [
      'Everything in Core',
      'Several campaigns and audiences',
      'New creative every two weeks',
      'Retargeting people who visited and did not enquire',
      'Landing pages built and tested for the campaign',
    ],
  },
]

// Stated up front because all three protect the client as much as me: too
// little spend gives Meta no data to optimise on, and a one-month trial judges
// a campaign while it is still learning.
export const adsConditions = [
  'Your ad spend is separate and paid straight to Meta, not to me.',
  'Minimum R4 000 a month in ad spend \u2014 below that Meta has too little data to optimise, and the results are not worth either of our time.',
  'Three months minimum, because campaigns need four to eight weeks before the numbers mean anything.',
]

// Shown under the packages, because it applies to all of them.
export const pricingNote =
  'I build your website before you pay anything, so you see the whole thing before any money changes hands. Prices are a starting point: you get a fixed quote upfront once I know what you need, and there are no surprises after that.'

// ── About ────────────────────────────────────────────────────────────────
export const about = {
  title: 'Hi, I’m Roland.',
  subtitle: 'I help growing businesses win more work online.',
  // Draft story: add a personal touch (how you started, what you enjoy) whenever you like.
  paragraphs: [
    'I’m a web designer and developer based in Johannesburg, South Africa, and I work with clients across South Africa, the United States and beyond — all remotely. I build fast, modern websites, mobile apps and custom software for everyone from plumbers and electricians to travel agencies, event companies and crane hire firms, designed to turn visitors into calls, enquiries and bookings.',
    'Every project starts the same way: I build your website first, so you can see exactly what you’re getting before you spend a cent. If you are happy with it, I take it live and stay just a WhatsApp away for changes.',
  ],
  // PLACEHOLDER: put your photo in /public (e.g. /public/roland.jpg) and set photo: '/roland.jpg'
  photo: '',
  photoAlt: 'Roland, web designer in Johannesburg, South Africa',
  values: [
    { icon: ChatsCircleIcon, title: 'One point of contact', text: 'You deal with me directly, from the first chat to launch day.' },
    { icon: EyeIcon, title: 'See it before you pay', text: 'No deposit. You pay once the site is built and you are happy with it.' },
    { icon: LightningIcon, title: 'Fast by default', text: 'Quick-loading, mobile-first sites that are ready for Google.' },
  ] satisfies { icon: Icon; title: string; text: string }[],
}

// ── FAQ ──────────────────────────────────────────────────────────────────
export const faqs = [
  {
    question: 'How much does a website cost?',
    answer:
      'One-page sites start at R5 000, business websites at R7 500 and online stores at R15 000. Apps and custom software are quoted individually. See the pricing page for what each one includes — and you get a fixed quote upfront before anything starts, so there are no surprises.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Most small business websites are built and live within one to two weeks, depending on how quickly we finalise your content — when you already have your text and photos ready, it’s often quicker.',
  },
  {
    question: 'Do I need my own domain and hosting?',
    answer:
      'No. I can register your domain and host your website for you, or use a domain and hosting you already have.',
  },
  {
    question: 'Can I make changes to the website myself?',
    answer:
      'Most clients simply WhatsApp me their changes and I update the site for them. If you’d rather edit it yourself, we can talk about adding a simple editor for the parts you change often.',
  },
  {
    question: 'Will my website show up on Google?',
    answer:
      'Every site is built to be fast, mobile-friendly and search-ready, with proper page titles and descriptions. I’ll also help you set up your Google Business Profile so you can appear in local searches and on Google Maps.',
  },
  {
    question: 'Do you work with clients outside South Africa?',
    answer:
      'Yes. I’m based in Johannesburg, South Africa, and I work with clients there, in the United States and further afield, entirely remotely over email, video calls and WhatsApp. I’m two hours ahead of UK time and seven ahead of New York, so I keep my mornings free for calls that suit you. Gauteng clients are welcome to meet in person.',
  },
]
