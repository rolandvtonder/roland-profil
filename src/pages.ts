// ─────────────────────────────────────────────────────────────────────────
//  SUB-PAGE CONTENT: one entry per service page and per case study.
//
//  Each of these becomes its own URL with its own title and description, so
//  it can rank in Google on its own rather than competing with the homepage.
//  Edit the copy here; the page layouts read from it.
// ─────────────────────────────────────────────────────────────────────────
// Kept free of React imports on purpose: scripts/build-pages.mjs reads this
// file directly in Node to generate each page's HTML, titles and schema.

export type FaqItem = { question: string; answer: string }

/** Icon names resolved to components in ServicePageView. */
export type ServiceIcon =
  | 'penNib'
  | 'code'
  | 'deviceMobile'
  | 'stack'
  | 'shoppingBag'
  | 'chartLineUp'
  | 'calendar'
  | 'airplane'
  | 'wrench'
  | 'truck'
  | 'megaphone'
  | 'house'
  | 'car'

export type ServicePage = {
  slug: string
  icon: ServiceIcon
  /** Shown in the browser tab and as the Google result headline. Keep under ~60 characters. */
  title: string
  /** The Google result snippet. Keep under ~155 characters. */
  description: string
  /** The on-page headline. */
  heading: string
  headingAccent: string
  intro: string
  /** The problem this service solves, in the client's words rather than mine. */
  problem: { title: string; body: string }
  includes: { title: string; text: string }[]
  process: { step: string; title: string; text: string }[]
  goodFor: string[]
  /** Optional 'what I am working on right now' note under the intro. */
  liveWork?: { label: string; text: string }
  faqs: FaqItem[]
  /** Project titles from content.ts to show at the bottom as proof. */
  relatedProjects: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'meta-ads',
    icon: 'megaphone',
    title: 'Facebook & Instagram Ads Management | Roland Web Design',
    description:
      'Meta ads done properly for South African businesses: real campaigns instead of boosted posts, tracking that shows what works, and the landing page built to match.',
    heading: 'Facebook and Instagram ads',
    headingAccent: 'that are not just boosted posts.',
    intro:
      'Most small businesses have tried advertising on Facebook. They pressed Boost on a post that was doing well, spent a few hundred rand, got some likes from people who already follow them, and decided ads do not work. That is not advertising. That is paying Meta to show your post to a slightly bigger version of the same audience.',
    liveWork: {
      label: 'Running now',
      text: 'I currently run campaigns for Flexi Travel & Safari, a client whose website I also built, across separate European and African safari audiences. Around 20 000 people reached a month on deliberately small test budgets while we work out which audiences and which wording actually convert.',
    },
    problem: {
      title: 'Boosting a post is not running an ad',
      body: 'The Boost button gives you almost none of the controls that make advertising work: who sees it, what happens when they click, and whether any of it turned into money. A real campaign picks an objective, targets people by what they do rather than who already follows you, sends them somewhere built to convert, and measures the result. Same platform, completely different machine underneath, and the difference is usually the entire return.',
    },
    includes: [
      { title: 'Campaigns built in Ads Manager', text: 'Proper objectives, audiences and placements, not the three options the Boost button offers.' },
      { title: 'Tracking set up first', text: 'The Meta pixel and conversion events on your site before a cent is spent, so we can see which ads produce enquiries rather than which produce likes.' },
      { title: 'Audiences worth paying for', text: 'People who visited your site, people who look like your existing customers, and people searching for what you do in your area.' },
      { title: 'Several versions, not one', text: 'Multiple images and wordings running against each other, with the losers switched off. Most of what works is found, not guessed.' },
      { title: 'The landing page too', text: 'I build the page the ad points at. An ads agency hands you a click; the page it lands on decides whether it was worth paying for.' },
      { title: 'A report you can actually read', text: 'What was spent, what came back, and what I am changing next. No dashboard logins, no jargon.' },
    ],
    process: [
      { step: '01', title: 'Work out the numbers', text: 'What a customer is worth to you, and what you can afford to pay to get one. Everything else follows from that.' },
      { step: '02', title: 'Set up properly', text: 'Business Manager, pixel, conversion events and the landing page, before any budget goes out.' },
      { step: '03', title: 'Start small and test', text: 'A modest budget across several versions to find what people respond to, rather than betting everything on one guess.' },
      { step: '04', title: 'Put money behind what works', text: 'Scale the winners, kill the rest, and keep testing. This is the part that never finishes.' },
    ],
    goodFor: [
      'Event planners, venues and hire companies with dates to fill',
      'Tour operators and travel businesses with a season to hit',
      'Trades wanting local leads rather than followers',
      'Online stores with something visual to sell',
      'Anyone who has been boosting posts and seeing nothing for it',
    ],
    faqs: [
      // Keep the ad-spend floor here in step with adsConditions in content.ts,
      // or the page contradicts the terms it is quoting.
      { question: 'How much does this cost?', answer: 'Two separate numbers. The ad budget goes straight to Meta, not to me, and starts at R4 000 a month — below that Meta has too little data to optimise on and you end up paying to guess. The management fee is mine: R3 500 once to set everything up properly in the first month, then R3 500 a month to run a single campaign, or R6 000 for several with retargeting and fresh creative every fortnight. Three months minimum, because a campaign is still learning before then. It is all on the pricing page.' },
      { question: 'Why not just boost posts myself?', answer: 'You can, and for building a following it is fine. But boosting gives you almost no control over targeting, no proper conversion tracking and no way to test versions against each other. If the goal is enquiries rather than likes, it is the wrong tool.' },
      { question: 'Do I need a website before running ads?', answer: 'For anything beyond brand awareness, yes. Sending paid traffic to a Facebook page or a weak page is how advertising budgets disappear. If you do not have a site yet, that comes first, and I build those too.' },
      { question: 'How soon will I see results?', answer: 'The first two to four weeks are mostly learning, which feels slow and is not wasted. Meta needs conversion data before it can find more of the right people. Anyone promising returns in week one is guessing.' },
      { question: 'Can you do Google Ads as well?', answer: 'Yes, and often it is the better fit. Meta is for demand you create; Google is for demand that already exists. A plumber wants Google, because people search when the pipe bursts. An event venue wants Meta, because nobody searches for a venue they have not imagined yet.' },
      { question: 'Who owns the ad account?', answer: 'You do. The Business Manager, the pixel data and the audiences stay in your account, so if we stop working together you keep everything that was built.' },
    ],
    relatedProjects: [],
  },
  {
    slug: 'web-design',
    icon: 'penNib',
    title: 'Web Design | Roland Web Design',
    description:
      'Custom website design for South African businesses. No templates. I build your website before you pay a cent.',
    heading: 'Web design that',
    headingAccent: 'earns its keep.',
    intro:
      'A website is usually the first thing a customer sees of your business, and they decide whether to trust you in about three seconds. I design sites that make that decision easy: clear, fast, and built around the one thing you want a visitor to do.',
    problem: {
      title: 'Most small business websites fail for the same reason',
      body: 'They are built to list information rather than to get a response. The phone number is buried three scrolls down, the photos are stock, and nothing tells a visitor why they should pick you over the next company in the search results. A good design fixes the order of things: who you are, why you can be trusted, and how to reach you, in that order and all within reach.',
    },
    includes: [
      { title: 'A design made for your business', text: 'Not a template with your logo dropped in. Your colours, your photos, your services, laid out around what your customers actually ask you.' },
      { title: 'Mobile first, properly', text: 'Most of your visitors are on a phone. I design for that screen first and scale up, rather than shrinking a desktop layout and hoping.' },
      { title: 'One obvious next step', text: 'Every page points at a single action, whether that is a call, a WhatsApp, a quote request or a booking.' },
      { title: 'Wireframes before pixels', text: 'We agree the structure before anything gets styled, so changes happen while they are cheap.' },
      { title: 'Your content, written properly', text: 'If you have no copy, I will draft it. Most clients find this the hardest part, so I do not leave you to it.' },
      { title: 'No deposit', text: 'You see your finished website before any money changes hands.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Tell me about your business and I build your website. No deposit, no obligation, nothing to sign.' },
      { step: '02', title: 'Refine together', text: 'Love it? We adjust until it feels right. Colours, wording, photos, layout.' },
      { step: '03', title: 'Build the rest', text: 'I build out the remaining pages in the agreed style and keep you updated as it comes together.' },
      { step: '04', title: 'Launch', text: 'Domain connected, hosting set up, ready for Google, and live.' },
    ],
    goodFor: [
      'Trades and services that need the phone to ring',
      'Tour operators and travel agencies',
      'Hire and equipment companies',
      'Any business whose current site was built more than five years ago',
    ],
    faqs: [
      { question: 'How much does a website design cost?', answer: 'It depends on how many pages and features you need. You get a fixed quote upfront before anything starts, so there are no surprises halfway through.' },
      { question: 'Do you use templates?', answer: 'No. Every site is designed around your business. Templates are why so many small business websites look like each other, and looking like everyone else is the opposite of what you are paying for.' },
      { question: 'What if I do not like the design?', answer: 'That is exactly why the first homepage is free. If it is not right, you have lost nothing and owe me nothing.' },
      { question: 'Can you redesign my existing site?', answer: 'Yes, and it is often the quickest win. You already have content and search history; a redesign keeps both and fixes how it looks and converts.' },
    ],
    relatedProjects: ['Karam Motors', 'LIFTR Co', 'Flexi Tours'],
  },
  {
    slug: 'web-development',
    icon: 'code',
    title: 'Web Development | Roland Web Design',
    description:
      'Hand-built, fast-loading websites for South African businesses. Responsive on every screen, built to be found on Google.',
    heading: 'Websites built',
    headingAccent: 'by hand, built to last.',
    intro:
      'Design is half of it. The other half is a site that loads quickly on a patchy mobile connection, works on every screen, and does not fall apart the first time you need something changed. I write the code myself rather than stacking plugins on top of each other.',
    problem: {
      title: 'Slow sites lose customers before they load',
      body: 'A page that takes five seconds on a phone loses a large share of its visitors before they see anything. Most of the weight comes from page builders and plugins doing work your site never needed. Hand-built pages carry only what they use, which is why they load in under a second and keep working when the signal is poor.',
    },
    includes: [
      { title: 'Fast by default', text: 'Compressed images, minimal scripts, and nothing loaded that the page does not need.' },
      { title: 'Works on every screen', text: 'Tested from small phones up to large desktops, not just the one I happen to be using.' },
      { title: 'Search ready from day one', text: 'Proper page titles, descriptions, structured data and a sitemap, so Google can read it correctly.' },
      { title: 'Accessible', text: 'Real contrast, keyboard navigation and screen-reader labels. It is the right thing to do and it also helps your ranking.' },
      { title: 'Content you can change', text: 'Where it makes sense, the parts you update often are separated from the code so they are easy to edit.' },
      { title: 'Integrations that work', text: 'WhatsApp, booking systems, payment providers, maps, enquiry forms that actually reach your inbox.' },
    ],
    process: [
      { step: '01', title: 'Agree the structure', text: 'Which pages exist, what each one is for, and what a visitor should do on it.' },
      { step: '02', title: 'Build', text: 'I build the pages, wire up the forms and integrations, and test on real devices.' },
      { step: '03', title: 'Review', text: 'You get a private link to click through everything and tell me what needs changing.' },
      { step: '04', title: 'Launch and hand over', text: 'Live on your domain with hosting, backups and a walkthrough of anything you will manage yourself.' },
    ],
    goodFor: [
      'Businesses whose current site is slow or breaks on mobile',
      'Anyone paying monthly for a page builder they never use',
      'Sites that need booking, quoting or payment built in',
      'Companies with a lot of content to organise properly',
    ],
    faqs: [
      { question: 'What do you build websites with?', answer: 'Modern, standards-based web technology rather than a drag-and-drop builder. The result is a site that loads fast, scores well on Google, and is not locked into a monthly platform fee.' },
      { question: 'Will I be able to edit it myself?', answer: 'Most clients prefer to message me their changes and have it done the same day. If you would rather edit it yourself, we can add a simple editor for the parts that change often.' },
      { question: 'How long does a build take?', answer: 'Most small business sites are live within one to two weeks of approving the design, depending on how quickly the content comes together.' },
      { question: 'Do I need to buy hosting?', answer: 'I can arrange hosting and your domain, or work with what you already have. Either way you own both.' },
    ],
    relatedProjects: ['Karam Motors', 'LIFTR Co', 'JPM Plumbing & Electrical'],
  },
  {
    slug: 'mobile-apps',
    icon: 'deviceMobile',
    title: 'Mobile App Development | Roland Web Design',
    description:
      'iOS and Android app design and development for South African businesses. From a simple booking app to a tool your whole team runs on.',
    heading: 'Mobile apps that',
    headingAccent: 'people actually open twice.',
    intro:
      'An app is worth building when it does something a website cannot: work offline, send a notification, live on the home screen, or use the camera and location. If your idea does not need those, I will tell you so and build you a web app instead for a fraction of the cost.',
    problem: {
      title: 'Most business apps get installed once and deleted',
      body: 'Usually because they were built as a shrunken version of a website, with nothing in them worth returning for. An app earns its place when it removes a step from someone\'s day: a technician logging a job on site without signal, a customer rebooking in two taps, a manager seeing today\'s numbers without opening a laptop.',
    },
    includes: [
      { title: 'iOS and Android from one build', text: 'One codebase for both platforms, which keeps the cost and the ongoing maintenance down.' },
      { title: 'Works without signal', text: 'Where it matters, the app keeps working offline and syncs when the connection comes back.' },
      { title: 'Push notifications', text: 'Reach people on their home screen without paying for messages or hoping an email is opened.' },
      { title: 'App Store and Play Store setup', text: 'Listings, screenshots, descriptions and the submission process handled.' },
      { title: 'Designed before it is built', text: 'You see and click through the screens before a line of code is written.' },
      { title: 'A plan for version two', text: 'Apps are never finished. I build the first version to be added to, not replaced.' },
    ],
    process: [
      { step: '01', title: 'Work out if you need one', text: 'An honest conversation about whether an app is right, or whether a website does the job cheaper.' },
      { step: '02', title: 'Design the screens', text: 'Clickable screens you can try on your own phone before anything is built.' },
      { step: '03', title: 'Build and test', text: 'Built in stages, with a test version on your phone throughout so there are no surprises.' },
      { step: '04', title: 'Publish', text: 'Submitted to the App Store and Play Store, through review, and live.' },
    ],
    goodFor: [
      'Teams working on site, often without signal',
      'Businesses with repeat customers who book regularly',
      'Anyone running operations on WhatsApp and spreadsheets',
      'Products that need the camera, GPS or notifications',
    ],
    faqs: [
      { question: 'How much does an app cost?', answer: 'Considerably more than a website, because there is more to build and two app stores to satisfy. We scope it properly first so you get a fixed number rather than an open meter.' },
      { question: 'Do I really need an app?', answer: 'Often not, and I will say so. If your idea works as a website that people can add to their home screen, that is faster and cheaper to build and needs no app store approval.' },
      { question: 'Can you update my existing app?', answer: 'Depending on how it was built, usually yes. Send me the details and I will tell you honestly whether it is better to extend or rebuild.' },
      { question: 'Who owns the app?', answer: 'You do. The code, the store listings and the accounts are yours.' },
    ],
    relatedProjects: ['LIFTR Co'],
  },
  {
    slug: 'custom-software',
    icon: 'stack',
    title: 'Custom Software Development | Roland Web Design',
    description:
      'Custom business software built around how you actually work: dashboards, booking and quoting systems, and tools off-the-shelf software gets wrong.',
    heading: 'Software shaped',
    headingAccent: 'around how you work.',
    intro:
      'Every business ends up with a spreadsheet that three people are scared to touch, or a process that only works because someone remembers all the steps. Custom software turns that into something reliable, without forcing you to change how you work to suit a product built for someone else.',
    problem: {
      title: 'Off-the-shelf software makes you work its way',
      body: 'You pay monthly for features you never use, while the one thing your business actually depends on is missing or awkward. So the real work happens in a spreadsheet alongside it, and now you have two versions of the truth. Software built for you does the opposite: it covers your process exactly, and nothing else.',
    },
    includes: [
      { title: 'Dashboards that answer real questions', text: 'Today\'s jobs, this month\'s revenue, what is overdue, who is where. The numbers you actually check.' },
      { title: 'Quoting and booking systems', text: 'Consistent quotes, trackable bookings, and nothing lost between a phone call and a diary.' },
      { title: 'Connecting what you already use', text: 'Your accounting package, your calendar, WhatsApp, your website enquiries, talking to each other.' },
      { title: 'Automating the repetitive bits', text: 'The reports someone rebuilds every Monday morning, or the follow-up nobody remembers to send.' },
      { title: 'Access levels', text: 'Staff see what they need to, you see everything, and the sensitive parts stay closed.' },
      { title: 'Your data stays yours', text: 'Exportable, readable and under your control. No hostage situations.' },
    ],
    process: [
      { step: '01', title: 'Watch how it works now', text: 'I learn your current process properly, including the workarounds, because those are usually the requirements.' },
      { step: '02', title: 'Scope the first version', text: 'The smallest thing that genuinely helps, delivered fast, rather than a twelve-month project.' },
      { step: '03', title: 'Build in stages', text: 'You use it while it is being built and shape it as it goes.' },
      { step: '04', title: 'Roll out and support', text: 'Training for the team, and I stay available for the changes that always surface in the first month.' },
    ],
    goodFor: [
      'Businesses running on spreadsheets that have outgrown them',
      'Teams re-entering the same information in two places',
      'Anyone paying for software that only half fits',
      'Companies whose process is their advantage and should not be changed to suit a product',
    ],
    faqs: [
      { question: 'Is custom software not expensive?', answer: 'It costs more upfront than a monthly subscription and less over several years, particularly once you count the time people spend working around software that does not fit. We start with the smallest useful version so you see value early.' },
      { question: 'What if my requirements change?', answer: 'They will. That is the main advantage of building it yourself rather than renting it: when your process changes, the software changes with it.' },
      { question: 'Where does my data live?', answer: 'Somewhere you control, and exportable at any time. You are never locked in.' },
      { question: 'Can you work with the systems we already have?', answer: 'Usually yes. Most accounting and scheduling packages can be connected, so new software adds to what you have rather than replacing all of it.' },
    ],
    relatedProjects: ['LIFTR Co', 'Flexi Tours'],
  },
  {
    slug: 'ecommerce',
    icon: 'shoppingBag',
    title: 'E-commerce Website Development | Roland Web Design',
    description:
      'Online stores for South African businesses. Easy for customers to shop, easy for you to manage, with local payment and delivery built in.',
    heading: 'Online stores',
    headingAccent: 'built to sell.',
    intro:
      'An online store lives or dies on the boring details: how fast the product pages load, how few steps there are to check out, and how easy it is for you to add stock on a Tuesday evening. I build stores that get those right rather than ones that merely look good in a screenshot.',
    problem: {
      title: 'Most abandoned carts are the shop\'s fault',
      body: 'People leave because the checkout asked them to create an account, or delivery cost appeared only at the final step, or the page took too long on a phone. Each of those is fixable. Removing steps between wanting something and paying for it is most of the work in building a store that sells.',
    },
    includes: [
      { title: 'Product pages that sell', text: 'Proper photos, clear pricing, stock status, and the answers to the questions that stop people buying.' },
      { title: 'A checkout with no dead ends', text: 'Guest checkout, delivery costs shown early, and as few fields as the sale needs.' },
      { title: 'South African payments', text: 'PayFast, Yoco, Ozow, card and EFT. The methods your customers already trust.' },
      { title: 'Delivery that makes sense', text: 'Courier rates, collection options and tracking, set up for how you actually ship.' },
      { title: 'A back office you will use', text: 'Adding a product should take two minutes, not a training course.' },
      { title: 'Built for Google Shopping', text: 'Structured product data so your items can appear in search and shopping results.' },
    ],
    process: [
      { step: '01', title: 'Map the catalogue', text: 'Products, variants, pricing rules and how customers will browse them.' },
      { step: '02', title: 'Design the shop', text: 'Home, category, product and checkout, designed around the path to a sale.' },
      { step: '03', title: 'Build and connect', text: 'Payments, delivery and stock wired up and tested with real test transactions.' },
      { step: '04', title: 'Launch and watch', text: 'Live, with analytics so we can see where people drop off and fix it.' },
    ],
    goodFor: [
      'Shops selling on WhatsApp and Instagram who have outgrown it',
      'Businesses with a physical store adding online sales',
      'Anyone paying commission on a marketplace they do not control',
      'Hire and equipment companies taking deposits online',
    ],
    faqs: [
      { question: 'Which payment providers can you set up?', answer: 'The ones South Africans actually use: PayFast, Yoco, Ozow, card and EFT. We pick based on your fees and what your customers expect.' },
      { question: 'Can I manage stock myself?', answer: 'Yes. Adding products, changing prices and marking items out of stock are all things you will do yourself, and I will show you how.' },
      { question: 'What does an online store cost to run?', answer: 'Hosting, a payment provider fee per transaction, and your domain. I will give you the real monthly figure upfront so there are no surprises.' },
      { question: 'Can you move my existing store?', answer: 'Usually yes, including products, customers and order history, depending on the platform you are on now.' },
    ],
    relatedProjects: ['Flexi Hire', 'LIFTR Co'],
  },
  {
    slug: 'seo',
    icon: 'chartLineUp',
    title: 'SEO & Website Performance | Roland Web Design',
    description:
      'Technical SEO, speed tuning and Google Business Profile setup for South African businesses, so the right customers find you.',
    heading: 'Get found by people',
    headingAccent: 'already looking for you.',
    intro:
      'Someone in your area is searching for what you do right now. Whether they find you or the company down the road comes down to a handful of unglamorous things: how fast your site loads, whether Google can read it properly, and whether your business details are consistent everywhere they appear.',
    problem: {
      title: 'Ranking is not a trick, it is maintenance',
      body: 'Nobody can guarantee you the top spot, and anyone who does is selling something. What actually works is the slow, dull version: a fast site Google can read, a verified Business Profile, genuine reviews, and a page for each thing you want to be found for. Done consistently, it compounds.',
    },
    includes: [
      { title: 'A technical audit in plain English', text: 'What is holding the site back, what it costs you, and what to fix first. No jargon, no 60-page PDF.' },
      { title: 'Speed tuning', text: 'Image compression, fewer scripts, and the Core Web Vitals scores Google measures you on.' },
      { title: 'Pages that can rank', text: 'A page for each service and each area, so you are not asking one homepage to rank for twenty things at once.' },
      { title: 'Google Business Profile', text: 'Set up or cleaned up properly: categories, services, photos, hours and service areas.' },
      { title: 'Structured data', text: 'The hidden markup that lets Google show your reviews, services and opening hours directly in results.' },
      { title: 'Search Console, read for you', text: 'I set it up and translate what it is telling you into things worth doing.' },
    ],
    process: [
      { step: '01', title: 'Audit', text: 'Where you stand now, what people are actually searching, and who you are competing with.' },
      { step: '02', title: 'Fix the foundations', text: 'Speed, structure, titles, descriptions and the technical issues blocking you.' },
      { step: '03', title: 'Build out the pages', text: 'A page for each service and location worth ranking for, written properly.' },
      { step: '04', title: 'Measure', text: 'Monthly, in plain language: what moved, what did not, what is next.' },
    ],
    goodFor: [
      'Businesses invisible for searches they should own',
      'Sites that are slow on mobile',
      'Anyone whose competitors appear on Google Maps and they do not',
      'Companies who have been sold SEO before and saw nothing for it',
    ],
    faqs: [
      { question: 'How long before I see results?', answer: 'Two to three months for local searches, longer for competitive national terms. Anyone promising first page in two weeks is either lying or about to do something that gets you penalised.' },
      { question: 'Can you guarantee a number one ranking?', answer: 'No, and neither can anyone else. Google does not sell positions in its organic results. What I can do is fix the things known to matter and show you the movement honestly.' },
      { question: 'Do I need to pay monthly?', answer: 'Not necessarily. Much of the value is in one-off fixes to the site itself. Ongoing work makes sense when you are actively competing for traffic.' },
      { question: 'What is a Google Business Profile?', answer: 'The listing that shows your business on Google Maps and in local results, with your hours, photos and reviews. For a local business it is often worth more than the website itself, and it is free.' },
    ],
    relatedProjects: ['Flexi Tours', 'Drip Dry Plumbing'],
  },
]

// ── Industry pages ───────────────────────────────────────────────────────
// The homepage stays general on purpose. These pages do the narrow targeting:
// nobody searches "web designer for growing businesses", they search "website
// for event planners". Same shape as a service page, different angle.
export const industryPages: ServicePage[] = [
  {
    slug: 'car-dealerships',
    icon: 'car',
    title: 'Website Design for Car Dealerships | Roland Web Design',
    description:
      'Websites for independent car dealerships in South Africa: stock listings with real prices, repayment estimators, finance applications and trade-in valuations.',
    heading: 'Websites for',
    headingAccent: 'car dealerships.',
    intro:
      'Almost nobody walks onto a floor cold any more. They look first, decide which two dealers are worth the drive, and only then get in the car. Your website is where that shortlist gets made — and if yours sends people back to a listing site to find out what anything costs, you are paying to be compared against everyone else.',
    problem: {
      title: 'The listing sites introduce the buyer, then stand between you',
      body: 'AutoTrader and Cars.co.za are worth being on — that is where people start. The trouble is what the page looks like when they get there: your car, sitting in a row next to eleven others at a similar price, with nothing on screen to say who you are or why forty years of trading under one name counts for anything. You pay for the listing, you pay for the lead, and the only thing the buyer can compare is price. A site of your own is the one place where the full stock, the finance answer and the reason to trust you sit together, with nobody else in the frame.',
    },
    includes: [
      { title: 'Every car on its own page', text: 'Full photo sets, year, mileage, colour and the price, on the listing itself. A buyer who has to enquire to find out what something costs usually just leaves.' },
      { title: 'A repayment estimator', text: 'Deposit, term and instalment worked out on your site against your actual stock. Buyers do this arithmetic anyway — better on your page than on a bank’s.' },
      { title: 'Finance applications that go somewhere', text: 'Your lenders listed, the document checklist spelled out, and an application that reaches you properly rather than as a one-line email.' },
      { title: 'Trade-in valuations worth reading', text: 'Make, model, year, mileage, condition and accident history, asked in a form that gives you enough to price the car before you phone back.' },
      { title: 'The reason to buy from you', text: 'How long you have traded, who runs it, where you are. Against a faceless online dealer this is the entire argument, and most dealership sites never make it.' },
      { title: 'WhatsApp tied to the car', text: 'The enquiry opens with the vehicle already attached, so nobody has to explain which bakkie they were looking at.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Send me a few of your cars and I will build your site, so you can see it before deciding anything.' },
      { step: '02', title: 'Sort out the stock side', text: 'How many cars you carry, how fast they turn, who loads them and whether photos come from you or a feed.' },
      { step: '03', title: 'Build', text: 'Stock, finance, trade-ins and the story of the business, tested on a phone throughout — which is where almost all car browsing happens.' },
      { step: '04', title: 'Launch and get found', text: 'Live on your domain, with your Google Business Profile set up so people searching for a dealer in your area find you.' },
    ],
    goodFor: [
      'Independent and family-run dealerships',
      'Bakkie, 4x4 and specialist dealers',
      'Dealers paying for leads on listing sites',
      'Anyone whose only presence is an AutoTrader page',
    ],
    faqs: [
      { question: 'Do you build websites for car dealerships?', answer: 'Yes. Karam Motors in Fourways, a family dealership trading since 1980, is a live client, and there is a full case study of that build in my portfolio.' },
      { question: 'Should I still list on AutoTrader and Cars.co.za?', answer: 'Yes. That is where most buyers start, and it is worth paying for. The aim is not to leave them, it is to own what happens next — so the buyer who searches your name, or clicks through from a listing, lands somewhere that sells you rather than just the car.' },
      { question: 'How does stock get updated when cars sell?', answer: 'Adding, editing and removing cars has to be quick and must not need a developer every time. How we set it up depends on how many cars you carry and how fast they move, and we work that out before building.' },
      { question: 'Should I show prices on my website?', answer: 'In almost every case, yes. Hiding the price to force a phone call wins the few who call and loses everyone who was comparing. A buyer who has seen the price and worked out their instalment is a far warmer lead than one who had to ask.' },
      { question: 'Can the site handle finance applications?', answer: 'Yes — your lenders, the document checklist and an application that arrives with enough detail to act on. It can include a repayment estimator so buyers answer the affordability question themselves.' },
      { question: 'What does a dealership website cost?', answer: 'It depends on how many cars you carry and whether you need finance tools and trade-in forms. You get a fixed quote upfront, and no deposit either way.' },
    ],
    relatedProjects: ['Karam Motors'],
  },
  {
    slug: 'accommodation',
    icon: 'house',
    title: 'Website Design for Guest Houses & Self-Catering | Roland Web Design',
    description:
      'Websites for guest houses, B&Bs and self-catering in South Africa: direct bookings instead of platform commission, live availability and WhatsApp enquiries.',
    heading: 'Websites for',
    headingAccent: 'guest houses and self-catering.',
    intro:
      'You already have guests. What you may not have is a way to take their booking without somebody else taking a cut of it. A good accommodation website is not a brochure — it is the cheapest booking channel you will ever own.',
    problem: {
      title: 'The platforms introduce you, then charge you forever',
      body: 'Booking.com and Airbnb are worth being on. They put you in front of people who have never heard of you. The problem is what happens next: the guest who loved their stay comes back through the same platform and you pay commission on them again, and again, for years. The guest was yours after the first visit. The booking was not. A site of your own turns a repeat guest into a repeat guest who costs you nothing.',
    },
    includes: [
      { title: 'Direct booking with live availability', text: 'Real dates, booked on your site. Every one of these is a night you keep in full.' },
      { title: 'Your platform rating, working for you', text: 'The reviews you earned on Booking.com shown on your own page. That borrowed credibility is what makes a stranger comfortable booking somewhere they have not heard of.' },
      { title: 'The questions that decide the booking', text: 'How far to the beach, how many it sleeps, parking, load-shedding and back-up power, whether dogs are allowed. Answered in the first screen, not a house-rules page.' },
      { title: 'The place, not just the property', text: 'Nobody books a two-bedroom flat. They book a weekend somewhere. The village, the beach and what there is to do get real space.' },
      { title: 'Photography that carries the sale', text: 'Properly compressed so a gallery still opens quickly on patchy signal, which is where half your guests will be looking.' },
      { title: 'WhatsApp for the awkward questions', text: 'Late check-in, a cot, the dog. The questions people will not book without asking, answered in a chat rather than lost.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Send me your best photographs and your rates, and I will build your site so you can see it before deciding.' },
      { step: '02', title: 'Sort out the booking side', text: 'How you keep your calendar now, whether you need deposits, and how direct bookings should reach you.' },
      { step: '03', title: 'Build', text: 'Rooms, rates, the area guide, the gallery and the booking flow, tested on a phone throughout.' },
      { step: '04', title: 'Launch and get found', text: 'Live on your domain, with your Google Business Profile set up so people searching your town can find you.' },
    ],
    goodFor: [
      'Guest houses, B&Bs and self-catering flats',
      'Small lodges and farm stays',
      'Owners paying commission on repeat guests',
      'Anyone whose only presence is a Booking.com listing',
    ],
    faqs: [
      { question: 'Do you build websites for guest houses and B&Bs?', answer: 'Yes. Bokkoms, a self-catering guesthouse in Paternoster, is a live client, and there is a full case study of that build in my portfolio.' },
      { question: 'Should I leave Booking.com and Airbnb?', answer: 'No. They are how new guests find you, and that is worth paying for. The aim is to own the guests they introduce you to, so that returning visitors and anyone who searches your name books direct instead.' },
      { question: 'Can the site show live availability?', answer: 'Yes. How it works depends on how you manage your calendar now, and whether you want to take a deposit or full payment at the time of booking. We work that out before anything is built.' },
      { question: 'I only have a few rooms. Is a website worth it?', answer: 'Usually yes, and the smaller you are the more the commission hurts. Work out what you paid in platform fees last year. For most small places, a website pays for itself within a season.' },
      { question: 'What about Google? Nobody searches my guesthouse by name.', answer: 'Some do, especially returning guests and people given your name by a friend, and those are exactly the bookings you want direct. Beyond that, a Google Business Profile puts you on the map for people searching your town, and I set that up as part of the job.' },
    ],
    relatedProjects: ['Bokkoms', 'Flexi Travel & Safari'],
  },
  {
    slug: 'event-planners',
    icon: 'calendar',
    title: 'Website Design for Event Planners | Roland Web Design',
    description:
      'Websites for event planners, venues and hire companies: galleries that sell, date-aware enquiry forms and fast quoting. Built before you pay, no deposit.',
    heading: 'Websites for',
    headingAccent: 'event planners.',
    intro:
      'Events are booked on two things: whether the last one looked good, and whether you replied before the next company did. Everything else on an event website is decoration. I build sites that get those two right first.',
    problem: {
      title: 'Most event websites bury the only thing that sells',
      body: 'The photographs. A planner, a venue or a hire company is selling an experience that has not happened yet, so the only proof available is what the last one looked like. Yet most event sites open with a paragraph about the company and hide the gallery three clicks in. Meanwhile the enquiry form asks for a message but never asks for the date, which is the one thing that decides whether you can take the job.',
    },
    includes: [
      { title: 'A gallery that loads fast', text: 'Real events, properly compressed. Hundreds of photographs that still open quickly on a phone at a venue viewing.' },
      { title: 'Date-first enquiries', text: 'The form asks the date, the headcount and the venue before anything else, so your first reply can be useful instead of a question.' },
      { title: 'Packages people can understand', text: 'Options priced as bundles rather than a parts list, because most clients are planning their first event and do not know what they need.' },
      { title: 'Indicative pricing', text: 'Even a from-price. Hiding it loses the people who were comparing, and comparing is what they are all doing.' },
      { title: 'WhatsApp quoting', text: 'Event quotes go back and forth about dates and numbers. A chat suits that; an email chain does not.' },
      { title: 'Built for Instagram traffic', text: 'Most event enquiries arrive from a phone, from a social link. The site is designed for that visitor first.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Send me a few photographs from your best event and I will build your site around them, before you pay anything.' },
      { step: '02', title: 'Shape the packages', text: 'We work out how your offering is best presented, as packages, as hire items, or both.' },
      { step: '03', title: 'Build', text: 'Gallery, enquiry flow, pricing and the pages that answer the questions you are tired of answering.' },
      { step: '04', title: 'Launch', text: 'Live on your domain, ready for Google, and set up so you can add new event photos yourself.' },
    ],
    goodFor: [
      'Event and wedding planners',
      'Venues taking bookings and viewings',
      'Tent, furniture and decor hire companies',
      'Catering, sound and lighting suppliers',
    ],
    faqs: [
      { question: 'Do you build websites for event planners?', answer: 'Yes. Event businesses have a specific need: a gallery that carries the sale, pricing people can act on, and an enquiry that captures the date before anything else. The Flexi Hire concept in my portfolio is built around exactly that.' },
      { question: 'Can the website show my availability?', answer: 'It can, though for most event businesses a date-first enquiry works better than a live calendar, because availability usually depends on the size of the job as well as the date.' },
      { question: 'I have hundreds of event photos. Will that slow the site down?', answer: 'Not if they are handled properly. Images get compressed and loaded only as someone scrolls to them, so a large gallery still opens fast on a phone.' },
      { question: 'Should I show prices for events?', answer: 'A starting price, yes. Event clients are comparing several suppliers at once, and the ones who hide pricing get skipped by people who had the budget anyway.' },
    ],
    relatedProjects: ['Flexi Hire', 'LIFTR Co'],
  },
  {
    slug: 'travel-and-tourism',
    icon: 'airplane',
    title: 'Website Design for Travel & Tour Operators | Roland Web Design',
    description:
      'Websites for tour operators, travel agencies and safari companies: browsable tours, clear pricing and enquiries that turn into bookings.',
    heading: 'Websites for',
    headingAccent: 'travel and tour operators.',
    intro:
      'A traveller planning a trip has six tabs open and is deciding on price, what is included, and whether your company looks like it will actually turn up at the hotel. The site that answers all three fastest gets the enquiry.',
    problem: {
      title: 'Travel sites lose bookings to the tab next door',
      body: 'Not to a better tour, usually. To a clearer page. The itinerary that does not say how many nights, the price hidden behind an enquiry form, the gallery that takes eight seconds to load on hotel wifi. Every one of those sends a traveller back to the comparison they were running, and they rarely come back.',
    },
    includes: [
      { title: 'A browsable tour catalogue', text: 'Days, nights, countries and a from-price on every card, so a traveller can compare without opening ten pages.' },
      { title: 'Pricing in the right currency', text: 'Quote inbound travellers in their currency and locals in rand. Asking someone to convert is asking them to leave.' },
      { title: 'Full itineraries', text: 'Day by day, with what is and is not included. This is what gets forwarded to the person paying.' },
      { title: 'Travel guides that bring traffic', text: 'People search destinations months before they search operators. Guides catch them early and introduce the tours.' },
      { title: 'WhatsApp enquiries', text: 'International and local travellers both reach for it. One tap from any tour.' },
      { title: 'Transfers and extras priced openly', text: 'Airport transfers and add-ons stated rather than hidden, because the companies that hide them lose to the ones that do not.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Tell me about your tours and I will build your site around your best destination photography, before you pay anything.' },
      { step: '02', title: 'Structure the catalogue', text: 'How tours are grouped, what a traveller sees first, and how packages and transfers fit together.' },
      { step: '03', title: 'Build', text: 'Tours, itineraries, guides and the enquiry flow, tested on a phone throughout.' },
      { step: '04', title: 'Launch', text: 'Live, search-ready, with the guides set up to keep bringing traffic.' },
    ],
    goodFor: [
      'Tour operators and day-tour companies',
      'Safari operators and lodges',
      'Travel agencies, leisure and corporate',
      'Transfer and shuttle services',
    ],
    faqs: [
      { question: 'Do you build websites for tour operators?', answer: 'It is the sector I have done the most work in. Flexi Tours and Flexi Travel & Safari are both live client sites, and there are three travel agency concept redesigns in my portfolio.' },
      { question: 'Can you handle two currencies or two markets?', answer: 'Yes. Flexi Travel & Safari sells safaris into Europe in euros and European trips into Southern Africa in rand, from one site, with each market seeing its own pricing.' },
      { question: 'Should tours show prices online?', answer: 'A from-price, yes. Travellers are comparing across tabs, and a page with no price is the easiest one to close.' },
      { question: 'Can you add online booking and payment?', answer: 'Yes, though whether you need full booking or a WhatsApp enquiry depends on how you handle availability. We work that out before building.' },
    ],
    relatedProjects: ['Flexi Travel & Safari', 'Flexi Tours'],
  },
  {
    slug: 'trades-and-services',
    icon: 'wrench',
    title: 'Website Design for Plumbers, Electricians & Trades | Roland Web Design',
    description:
      'Websites for plumbers, electricians and trades: always-visible phone numbers, service areas, real finished work and quote forms that get used.',
    heading: 'Websites for',
    headingAccent: 'trades and services.',
    intro:
      'Nobody browses for a plumber. They search when something has gone wrong, they pick from the first few results, and they call. A trade website has one job: be the one they call.',
    problem: {
      title: 'Trade websites are judged in under a minute',
      body: 'The customer is stressed, on a phone, and comparing three companies. They are not reading your history. They want to know you cover their area, that you can come out when they need you, and that the last person who called you was glad they did. Anything that makes them scroll to find your number is a reason to go back to the search results.',
    },
    includes: [
      { title: 'A number that follows the page', text: 'On a phone the call button stays on screen. The gap between deciding and dialling should be zero.' },
      { title: 'Hours and call-outs stated up top', text: 'Whether you answer at night is the single most important fact about an emergency trade.' },
      { title: 'Services in customer language', text: 'Burst pipes and blocked drains, not trade terminology. The words people actually type.' },
      { title: 'Real finished work', text: 'Photographs of your own jobs. In a trade nobody can assess, showing the standard is the whole argument.' },
      { title: 'Service areas spelled out', text: 'Which suburbs you cover, so you stop fielding calls from the wrong side of town.' },
      { title: 'A quote form with photo upload', text: 'For planned work. A picture of the problem saves two phone calls.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Tell me what you do and where, and I will build your site around getting the phone to ring, before you pay anything.' },
      { step: '02', title: 'Gather the proof', text: 'Your finished jobs, your reviews, your certifications. These do the convincing.' },
      { step: '03', title: 'Build', text: 'Services, areas, FAQs and the call and quote routes, tested on a phone first.' },
      { step: '04', title: 'Launch', text: 'Live, and set up on Google so people searching your area can find you.' },
    ],
    goodFor: [
      'Plumbers, electricians and handymen',
      'Emergency and 24-hour call-out businesses',
      'Builders, roofers and renovators',
      'Anyone whose work arrives by phone',
    ],
    faqs: [
      { question: 'Do you build websites for plumbers and electricians?', answer: 'Yes. There are two trade concepts in my portfolio, Drip Dry Plumbing and JPM Plumbing & Electrical, both built around turning a search into a phone call as fast as possible.' },
      { question: 'What should a trade website have on it?', answer: 'A phone number that is always visible, your hours and whether you do call-outs, the areas you cover, your services in plain words, and reviews. Everything else is secondary.' },
      { question: 'Do I need a quote form if people just phone?', answer: 'For emergencies, no. For planned work like a rewire or a geyser replacement, a short form with a photo upload gets you better enquiries and fewer wasted calls.' },
      { question: 'Will it help me show up on Google Maps?', answer: 'The site helps, but the bigger lever is a Google Business Profile with real reviews. I will set that up and show you how to ask customers for reviews properly.' },
    ],
    relatedProjects: ['Drip Dry Plumbing', 'JPM Plumbing & Electrical'],
  },
  {
    slug: 'hire-and-equipment',
    icon: 'truck',
    title: 'Website Design for Hire & Equipment Companies | Roland Web Design',
    description:
      'Websites for plant, crane, tent and equipment hire: catalogues with real specifications, proof of past jobs and quoting that works from a site.',
    heading: 'Websites for',
    headingAccent: 'hire and equipment.',
    intro:
      'Hire is a date business and a spec business. The customer needs to know you have the right machine, that it will fit their site, and how fast they can get a price. The company that answers first usually gets the job.',
    problem: {
      title: 'Hire companies lose work to slow quoting',
      body: 'The customer has a date, a size and a budget, and they are asking four suppliers at once. If your site makes them fill in a long form and wait a day, somebody who replied in ten minutes already has the booking. The website\u2019s job is to shorten that gap, not to describe your company history.',
    },
    includes: [
      { title: 'A catalogue with real specifications', text: 'Capacities, reach, dimensions and weights, stated plainly. Your customers are checking whether it fits.' },
      { title: 'Proof of past jobs', text: 'Photographs of your equipment on real sites. In hire, having done it before is the entire sales pitch.' },
      { title: 'Packages as well as items', text: 'Bundles for customers who do not know what they need item by item.' },
      { title: 'Date-first enquiries', text: 'Asking the date upfront stops you quoting on stock that is already out.' },
      { title: 'WhatsApp quoting with photos', text: 'The fastest way to quote is a picture of the site. One tap from any page.' },
      { title: 'Separate sales from hire', text: 'If you sell equipment as well, it gets its own route so neither confuses the other.' },
    ],
    process: [
      { step: '01', title: 'I build it first', text: 'Send me your fleet list and a few job photographs, and I will build your site before you pay anything.' },
      { step: '02', title: 'Structure the fleet', text: 'How machines are grouped, what specifications matter, and how customers will search them.' },
      { step: '03', title: 'Build', text: 'Catalogue, galleries, quoting routes and any sales listings.' },
      { step: '04', title: 'Launch', text: 'Live and search-ready, with a page per machine type so each can be found on its own.' },
    ],
    goodFor: [
      'Plant, crane and access equipment hire',
      'Tent, furniture and event hire',
      'Tool and construction equipment hire',
      'Companies hiring and selling equipment',
    ],
    faqs: [
      { question: 'Do you build websites for hire companies?', answer: 'Yes. LIFTR Co is a live client in nationwide crane and access equipment hire, and Flexi Hire is a tent and event furniture hire concept in my portfolio.' },
      { question: 'Can the site list every machine we have?', answer: 'Yes, with a page per machine type so that searches like "spider crane hire" land on the page about spider cranes rather than a homepage.' },
      { question: 'Should we show hire rates online?', answer: 'At least a starting range where you can. Hidden pricing loses the customers who are comparing, and in hire that is most of them.' },
      { question: 'We hire and we sell. Can one site do both?', answer: 'Yes, and it should, with two clear routes from the homepage. LIFTR Co runs crane hire and plant sales from one site without the two getting tangled.' },
    ],
    relatedProjects: ['LIFTR Co', 'Flexi Hire'],
  },
]

// ── Section pages ────────────────────────────────────────────────────────
// The homepage keeps a shortened version of each of these; the full version
// lives on its own URL so it can rank for its own terms.
export type SectionPage = {
  slug: string
  title: string
  description: string
  eyebrow: string
  heading: string
  headingAccent: string
  intro: string
}

export const sectionPages: SectionPage[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy | Roland Web Design',
    description:
      'What Roland Web Design collects, why, and how to have it deleted. No cookies, no analytics, no tracking — only what you type into the contact form.',
    eyebrow: 'Privacy',
    heading: 'What I do',
    headingAccent: 'with your information.',
    intro:
      'Short version: this site sets no cookies, runs no analytics and tracks nobody. The only information I hold is what you type into the contact form, and I will delete it the moment you ask.',
  },
  {
    slug: 'reviews',
    title: 'Client Reviews | Roland Web Design',
    description:
      'What clients say about working with Roland Web Design, in their own words: reviews from LIFTR Co and Flexi Tours, each linking to the live site behind it.',
    eyebrow: 'Reviews',
    heading: 'What clients say,',
    headingAccent: 'in their own words.',
    intro:
      'Anyone can write nice things about themselves on their own website. These were written by the people who paid for the work, published exactly as they sent them, and every one links to the business it came from so you can check it.',
  },
  {
    slug: 'pricing',
    title: 'Website Prices South Africa | Roland Web Design',
    description:
      'What a website costs: one-page sites from R5 000, business websites from R7 500, online stores from R15 000. No deposit, fixed quote upfront.',
    eyebrow: 'Pricing',
    heading: 'What it costs,',
    headingAccent: 'before you ask.',
    intro:
      'Most web designers make you enquire to find out what they charge. Here are the numbers. I build your website before you pay, so you see what you are buying before any money changes hands, and you get a fixed quote upfront rather than an open meter.',
  },
  {
    slug: 'work',
    title: 'Web Design Portfolio | Roland Web Design',
    description:
      'Websites I have designed and built: crane hire, safari travel, Cape Town tours, plumbing, electrical and event hire, for clients in South Africa and internationally.',
    eyebrow: 'Portfolio',
    heading: 'Every site',
    headingAccent: 'I have designed and built.',
    intro:
      // These two counts are written out, so they go stale silently. They must
      // match `projects` in content.ts: status 'client' and status 'concept'.
      // pages.ts cannot import content.ts to derive them -- content.ts pulls in
      // React icons, and scripts/build-pages.mjs imports this file from Node.
      'Five live client sites on their own domains, and six concept redesigns I built to pitch businesses I wanted to work with. Hover a preview to scroll through the whole page, or open the case study behind it.',
  },
  {
    slug: 'how-it-works',
    title: 'How It Works | I Build It Before You Pay',
    description:
      'How a website project runs with me: I build it first, then launch and ongoing support. See your new site before you spend a cent.',
    eyebrow: 'Process',
    heading: 'How a project runs,',
    headingAccent: 'from first chat to live.',
    intro:
      'The same four steps every time, and the first one costs you nothing. You see a real design of your homepage before any money changes hands, so the decision is made on something you can look at rather than a promise.',
  },
  {
    slug: 'services',
    title: 'Web Design & Development Services | Roland Web Design',
    description:
      'Web design and development, mobile apps, custom software, e-commerce, SEO and ongoing care for growing businesses in South Africa and internationally.',
    eyebrow: 'Services',
    heading: 'Everything I do,',
    headingAccent: 'and who it suits.',
    intro:
      'From a single landing page to an online store, a mobile app or software built to order. Each service has its own page explaining what is included, how it runs and what it costs you in time.',
  },
  {
    slug: 'about',
    title: 'About Roland | Web Designer in Johannesburg',
    description:
      'I am Roland, a web designer and developer in Alberton, Johannesburg, working with clients across South Africa, the United States and beyond.',
    eyebrow: 'About',
    heading: 'Hi, I am Roland.',
    headingAccent: 'You deal with me directly.',
    intro:
      'No account manager, no team you never meet, no handover to someone else once the contract is signed. The person who designs your site is the person who builds it and the person who answers when you need something changed.',
  },
  {
    slug: 'faq',
    title: 'Website Design FAQ | Costs, Timing and Hosting',
    description:
      'Common questions about website design: what it costs, how long it takes, who owns the domain and hosting, and how paying after you see it works.',
    eyebrow: 'FAQ',
    heading: 'The questions',
    headingAccent: 'I get asked most.',
    intro:
      'Cost, timing, hosting, who owns what, and how paying only once you have seen it actually works. If yours is not here, send me a WhatsApp and I will answer it properly.',
  },
  {
    slug: 'contact',
    title: 'See Your Site Before You Pay | Contact Roland Web Design',
    description:
      'Tell me about your business and I will build your website first, with no deposit. Email, WhatsApp or the form, whichever suits you.',
    eyebrow: 'Contact',
    heading: 'See it before you pay.',
    headingAccent: 'See it before you pay.',
    intro:
      'Tell me a little about your business and I will build your website first. If you are happy with it, you pay and we take it live. If you are not, you have lost nothing and owe me nothing.',
  },
]

// ── Case studies ─────────────────────────────────────────────────────────
// One page per client project. These are the pages with a real chance of
// ranking for niche searches like "crane hire website".
export type CaseStudy = {
  slug: string
  /** Must match a `title` in `projects` in content.ts, so the screenshot and links are reused. */
  project: string
  /**
   * 'client' = a paid, live project. 'concept' = a redesign Roland designed and
   * built unprompted to pitch the business. Concept pages say so plainly, and
   * their titles target the industry rather than the company name so they don't
   * compete with the real business for its own name.
   */
  status: 'client' | 'concept'
  title: string
  description: string
  heading: string
  headingAccent: string
  intro: string
  client: { label: string; value: string }[]
  brief: string
  built: { title: string; text: string }[]
  decisions: { title: string; text: string }[]
  outcome: string
  faqs: FaqItem[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'architect-website',
    project: 'Roon Architects',
    status: 'client',
    title: 'Architect Website Design Case Study | Roon Architects, Paternoster',
    description:
      'How I designed and built roonargitektearchitects.com for an architect with fifty-one years of work behind him: a bilingual project archive, an awards timeline, and a 45 000-seat stadium among the houses.',
    heading: 'Fifty-one years of buildings,',
    headingAccent: 'finally in one place.',
    intro:
      'Alvin Roon graduated in architecture in 1975 and has not stopped since. Pretoria first, then Paternoster on the West Coast from 2007. In between: family homes and holiday houses, a retirement village, research laboratories, a museum, a brewery, and the 45 000-seat Royal Bafokeng Stadium that went on to host the 2010 World Cup. All of it under four different practice names, and almost none of it findable. He had a website. It was years behind the work it was meant to show.',
    client: [
      { label: 'Client', value: 'Roon Argitekte / Roon Architects' },
      { label: 'Industry', value: 'Architecture' },
      { label: 'Based', value: 'Bek Bay, Paternoster, West Coast' },
      { label: 'Scope', value: 'Design, build, copywriting, photo work, SEO, launch' },
    ],
    brief:
      'An architect\'s website has a harder job than most. It has to win the next house while standing as the record of a career, and for Alvin those are the same argument: the reason to trust him with a cottage in Paternoster is the fifty years and the stadium behind it. The old site did neither. The work existed, in good order, in his own files. It simply was not anywhere a prospective client would ever look.',
    built: [
      { title: 'An archive in three parts', text: 'Twenty-one buildings sorted into houses and villages, sports and leisure, and commerce and institutions, each carrying its own date range and the towns the work stands in. Fifty years is unreadable as a list and obvious as three.' },
      { title: 'English and Afrikaans together', text: 'Alvin asked for Afrikaans and he was right to. Project titles and headings run in Afrikaans, the explanation in English, on the same page \u2014 so a Weskus client reads it in their own language without shutting anybody else out.' },
      { title: 'An awards timeline', text: 'Three awards across ten years, one of them an international IAKS award from Germany, set against the four names the practice has traded under since 1980. Credentials in a sidebar are decoration. In sequence they read as a career.' },
      { title: 'The six stages, stated plainly', text: 'Inception to completion, with the part that actually matters said out loud: at a one-person practice the architect who hears your brief is the one who draws it, submits it and stands on site with your builder.' },
      { title: 'WhatsApp straight to the architect', text: 'No form, no office, no gatekeeper. The button on every page opens a message to Alvin himself, which for a practice of one is the honest answer and the fast one.' },
    ],
    decisions: [
      { title: 'Open on a veranda, not on the stadium', text: 'Royal Bafokeng is the credential, but most enquiries are houses. The homepage opens on a Paternoster veranda looking out at the Atlantic, and the stadium arrives a scroll later, where it works as proof rather than as a boast.' },
      { title: 'Two languages at once, not a toggle', text: 'A language switch makes a visitor pick a side before they have read a word. Running Afrikaans and English on the same page is how people on the West Coast actually talk, and it costs nothing to the reader who only has one of them.' },
      { title: 'Date everything', text: 'Every project carries its year and its town. In a fifty-year archive an undated photo is just a photo. Dated, it is evidence of a practice that never stopped working.' },
      { title: 'Static pages on a global network', text: 'Twenty-one project pages of heavy photography, built as static files and served from Cloudflare. It opens fast wherever it is opened from, and it costs a one-person practice almost nothing to keep running.' },
    ],
    outcome:
      'Roon Argitekte now has a site that carries fifty-one years in a form a client can take in: a dated archive doing the convincing, three awards reading as a career rather than a list, and a WhatsApp button that reaches the architect himself.',
    faqs: [
      { question: 'Do you build websites for architects?', answer: 'Yes. An architecture practice has a particular problem \u2014 the work is the entire sales argument, but it is usually decades of it, scattered across old files and hard drives. The job is organising it so somebody can see a career in under a minute. Roon Architects is a working example.' },
      { question: 'Can you build a website in Afrikaans?', answer: 'Yes, and in both languages at once where that suits your clients. Roon Architects runs Afrikaans headings and project titles alongside English explanation on the same page, rather than making a visitor choose a language before they have seen anything.' },
      { question: 'What if my project photos are not organised?', answer: 'Then sorting them becomes part of the job. Alvin handed over a well-kept archive with dates already attached, and that made this project faster \u2014 but where that does not exist, dating, sorting and optimising the work is normal scope. You do not need it tidy before you call.' },
      { question: 'How long does a site like this take?', answer: 'A site of this size \u2014 twenty-one project pages, two languages and a full photo archive \u2014 runs a few weeks from the first meeting to launch, depending mostly on how quickly the material comes together.' },
    ],
  },
  {
    slug: 'car-dealership-website',
    project: 'Karam Motors',
    status: 'client',
    title: 'Car Dealership Website Design Case Study | Karam Motors Fourways',
    description:
      'How I designed and built karammotors.co.za for a family-run Fourways dealership: stock listings with full photo sets, a repayment estimator, finance to five lenders and trade-in valuations.',
    heading: 'A family dealership,',
    headingAccent: 'online after 46 years.',
    intro:
      'Karam Motors has been buying and selling cars in Johannesburg since 1980 — first on Oxford Street in Randburg, now in Fourways. Lenny Karam opened the doors, his son Greg runs it today, and the next generation is already in the business. Forty-six years of reputation, all of it built on the floor and by word of mouth, and none of it visible where people now start looking for a car.',
    client: [
      { label: 'Client', value: 'Karam Motors' },
      { label: 'Industry', value: 'Pre-owned car dealership' },
      { label: 'Based', value: 'Fourways, Johannesburg' },
      { label: 'Scope', value: 'Design, build, stock system, launch' },
    ],
    brief:
      'Buying a used car is an anxious purchase, and almost all of that anxiety is about the seller rather than the car. A family that has traded under its own name for forty-six years has the answer to that already — it just had nowhere to say it. The job was to carry the trust that works on the floor onto a screen, and to answer the three questions every buyer has before they will pick up the phone: what have you got, can I afford it, and what is my car worth.',
    built: [
      { title: 'Every car on its own page', text: 'Thirteen cars on the floor, each with ten to twelve photographs, the year, colour, mileage and price. No contacting the dealer to find out what something costs.' },
      { title: 'A repayment estimator tied to real stock', text: 'Pick a car, set a deposit and a term, and see the monthly instalment. Buyers do this arithmetic anyway, usually on a bank site that then tries to sell them its own finance.' },
      { title: 'Five lenders, one application', text: 'ABSA, Marquis Finance, MFC, Standard Bank and WesBank, with the document checklist stated plainly so nobody arrives missing a bank statement.' },
      { title: 'A trade-in valuation that asks the right questions', text: 'Make, model, year, mileage, condition and accident history, structured so the dealership can price it properly and come back inside 48 hours.' },
      { title: 'The services, told as you scroll', text: 'Finance, trade-ins, licensing and warranties presented as a pinned sequence against full-bleed photography of cars actually on the floor.' },
      { title: 'The family story, given room', text: 'Oxford Street in 1980, Greg taking the keys, and the family in the business now. Against a faceless online dealer, that story is the whole advantage.' },
    ],
    decisions: [
      { title: 'Put the year on the door', text: '“Family owned since 1980” is the first thing on the site. A buyer deciding between a private seller and a dealer is weighing exactly one thing, and four decades of trading under the same name settles it faster than any amount of copy.' },
      { title: 'Show the price, always', text: 'Plenty of dealer sites hide prices to force an enquiry. That wins the few who call and loses everyone else. Every car here carries its price, its mileage and its photographs on the listing itself.' },
      { title: 'Photograph the stock properly', text: 'The cars are shot full-bleed and given real space. On a used-car site the photography is the product, and a grid of thumbnails would have undersold what is on the floor.' },
      { title: 'Let buyers do the maths themselves', text: 'The estimator answers “can I afford this” without a phone call. Someone who has already worked out their instalment arrives ready to buy rather than ready to ask.' },
      { title: 'Keep WhatsApp one tap away', text: 'Car buyers ask a question long before they walk in. The enquiry opens already addressed, so nobody has to explain who they are or what they were looking at.' },
    ],
    outcome:
      'Karam Motors now has a site that does what their floor does: shows the stock, prices it openly, answers the finance question before it is asked, and puts a family name behind all of it. Someone searching for a car in Fourways can see what is available, work out the instalment and start a trade-in without speaking to anyone — and arrives already knowing who they are dealing with.',
    faqs: [
      { question: 'Do you build websites for car dealerships?', answer: 'Yes. Karam Motors in Fourways is a live example. A dealership site has specific work to do: list stock with proper photography and prices, answer the finance question, and take trade-in enquiries in a form that is actually useful to the dealer.' },
      { question: 'Can the site handle stock that changes every week?', answer: 'Yes. Cars come and go, so adding, editing and removing stock has to be quick and must not need a developer every time. That gets set up as part of the build.' },
      { question: 'Should a dealership show prices online?', answer: 'In almost every case, yes. Hiding the price to force an enquiry wins the handful of people who call and loses everyone who is comparing. A buyer who has seen the price and worked out the instalment is a far warmer lead than one who had to ask.' },
      { question: 'What does a dealership website cost?', answer: 'It depends on how many cars you carry and whether you need finance tools and trade-in forms. You get a fixed quote upfront and no deposit, so you can see the whole site before deciding.' },
    ],
  },
  {
    slug: 'guest-house-website',
    project: 'Bokkoms',
    status: 'client',
    title: 'Guest House Website Design Case Study | Bokkoms Paternoster',
    description:
      'How I built a direct-booking website for a self-catering guesthouse in Paternoster: live availability, WhatsApp enquiries, and an escape from booking-platform commission.',
    heading: 'A guesthouse site built',
    headingAccent: 'to stop paying commission.',
    intro:
      'Bokkoms is a two-bedroom self-catering guest flat a few minutes\u2019 walk from Bekbaai beach in Paternoster, run by hosts who live upstairs. Like most small places on the West Coast, nearly every booking arrived through a platform \u2014 and every one of those bookings left with a slice of the nightly rate attached.',
    client: [
      { label: 'Client', value: 'Bokkoms Self-Catering' },
      { label: 'Industry', value: 'Guesthouse and self-catering' },
      { label: 'Based', value: 'Paternoster, West Coast' },
      { label: 'Scope', value: 'Design, build, booking setup, launch' },
    ],
    brief:
      'A guest who finds you on a booking platform is not your guest, they are the platform\u2019s. You pay for them every time they return. The job was to give Bokkoms somewhere of their own to send people \u2014 a site that answers what a guest actually wants to know and lets them book on the spot, without the trust gap that normally makes people retreat to the platform they recognise.',
    built: [
      { title: 'Live availability and direct booking', text: 'Guests see real dates and book on the site. Every booking that comes through here is one the owners keep in full.' },
      { title: 'The platform rating, used as proof', text: '9.3 out of 10 from 91 reviews, shown on their own page. The reviews live on a booking platform, so borrowing that credibility is what makes a stranger comfortable booking direct.' },
      { title: 'The questions guests actually ask', text: 'How far to the beach, how many it sleeps, is there back-up power, are dogs allowed. Answered in the first screen rather than buried in a house-rules page.' },
      { title: 'The village, not just the flat', text: 'People do not book Paternoster for a kitchen. Bekbaai beach, Cape Columbine and the food and art the village is known for get their own space.' },
      { title: 'WhatsApp for everything else', text: 'Some guests want to ask about a cot, a late check-in or the dog before they commit. One tap, and the booking follows the conversation.' },
    ],
    decisions: [
      { title: 'Lead with the place, not the property', text: 'Full-bleed photography of the coastline and the village above the room details. Nobody dreams about a two-bedroom flat; they dream about the West Coast and then check whether the flat works.' },
      { title: 'Put the numbers where they cannot be missed', text: 'Distance to the beach, how many it sleeps, the guest rating and back-up power, as plain figures near the top. Those four decide whether someone keeps reading.' },
      { title: 'Say the hosts live upstairs', text: 'It could read as a drawback and it is actually the selling point against a faceless rental. Stated openly, with the promise that they are out of the way when you want them to be.' },
      { title: 'Make booking direct the easiest option', text: 'Not by hiding the platforms, but by making the direct route faster and the page more reassuring than a listing ever is.' },
    ],
    outcome:
      'Bokkoms now have somewhere of their own to send guests \u2014 a site that answers the questions that decide a booking, shows the rating they earned elsewhere, and takes the booking without a commission attached.',
    faqs: [
      { question: 'Do you build websites for guesthouses and self-catering?', answer: 'Yes. Accommodation has a very specific job to do: answer the handful of questions that decide a booking, prove you are trustworthy, and take the booking before the guest goes back to comparing. Bokkoms in Paternoster is a live example.' },
      { question: 'Can a small guesthouse really get direct bookings?', answer: 'Yes, and it is usually the single most profitable change a small place can make. Booking platforms charge a commission on every night. A guest who books direct the second time has paid for the website several times over.' },
      { question: 'Should I still list on Booking.com and Airbnb?', answer: 'Almost certainly, because that is where new guests find you. The aim is not to leave the platforms, it is to own the guests they introduce you to \u2014 so returning visitors and anyone who searches your name books direct.' },
      { question: 'Can you add live availability and online payment?', answer: 'Yes. How far it goes depends on how you manage your calendar and whether you need deposits or full payment upfront, and we work that out before building.' },
    ],
  },
  {
    slug: 'safari-travel-website',
    project: 'Flexi Travel & Safari',
    status: 'client',
    title: 'Safari Website Design Case Study | Flexi Travel & Safari',
    description:
      'How I designed and built flexitravelandsafari.com: African safaris sold to Europe and America, European holidays sold to Southern Africa, and a payment plan built into the site.',
    heading: 'One brand,',
    headingAccent: 'two opposite markets.',
    intro:
      'Flexi Travel & Safari sells African safaris to travellers in Europe and America, and European holidays to travellers in South Africa, Botswana and Namibia. Two audiences who share almost nothing: different continents, different currencies, different reasons to book and different fears about doing it.',
    client: [
      { label: 'Client', value: 'Flexi Travel & Safari' },
      { label: 'Industry', value: 'Safari and international travel' },
      { label: 'Markets', value: 'Europe, America, Southern Africa' },
      { label: 'Scope', value: 'Design, build, SEO, launch' },
    ],
    brief:
      'Most travel sites address one kind of traveller. This one had to address two who want opposite things, without either feeling they had landed somewhere meant for someone else. A visitor in Madrid looking at safaris and a visitor in Johannesburg saving for Spain needed to find their half within seconds of arriving.',
    built: [
      { title: 'Two front doors, one homepage', text: 'The site splits at the top into African Safaris and European Adventures, each labelled with who it is for. Nobody has to work out which half is theirs.' },
      { title: 'Prices in the right currency', text: 'Safaris quoted in euros for the European market, European trips in rand for the Southern African one. Asking somebody to convert is asking them to leave.' },
      { title: 'A payment plan built into the product', text: 'European holidays can be paid monthly over up to twelve months before departure. That is the reason this business wins bookings, so it gets its own page and sits in every itinerary card.' },
      { title: 'Signature itineraries with real detail', text: 'Duration, nights, countries and a from-price on every card, because travellers compare before they enquire and hidden pricing loses them.' },
      { title: 'The founder\u2019s story told properly', text: 'She grew up in Hwange, Zimbabwe, where elephants wandered out of the reserve into her uncles\u2019 fields, and now lives in Spain. That story is the entire differentiator against a booking site, so it gets room.' },
      { title: 'Travel guides for search', text: 'Content aimed at people researching a destination months before they are ready to book, bringing them in early.' },
    ],
    decisions: [
      { title: 'Split the audience, not the brand', text: 'Two separate sites would have halved the credibility and doubled the upkeep. One brand with two clear routes keeps the story whole and the admin sane.' },
      { title: 'Lead with feeling, follow immediately with facts', text: 'Full-bleed photography to carry the idea, then days, nights, countries and price directly underneath. Travel is decided emotionally and justified practically.' },
      { title: 'Make the payment plan a headline, not small print', text: 'For a South African paying for Europe, spreading the cost over twelve months is the deciding factor. Burying it in terms would have wasted the best argument on the site.' },
      { title: 'Segment the safaris by who is travelling', text: 'Couples, families, women travelling together and the well-travelled each want a different trip. Sorting by traveller rather than by country matches how people actually choose.' },
    ],
    outcome:
      'A single site that serves two continents without compromise: a European visitor finds safaris priced in euros, a South African visitor finds Europe priced in rand and payable monthly, and both meet the same founder\u2019s story on the way through.',
    faqs: [
      { question: 'Can one website serve two completely different markets?', answer: 'Yes, if the split happens immediately and each route is complete on its own. The mistake is blending both audiences into one homepage, which leaves neither convinced. This site splits at the top and keeps currency, pricing and tone consistent within each half.' },
      { question: 'Do you build websites for safari and tour operators?', answer: 'Yes, it is the sector I have done the most work in. Flexi Travel & Safari and Flexi Tours are both live client sites, and there are several concept redesigns for travel agencies in my portfolio.' },
      { question: 'Can you show prices in more than one currency?', answer: 'Yes. On this site safaris are quoted in euros for the European and American market and European trips in rand for Southern Africa, because asking someone to do the conversion themselves costs you enquiries.' },
      { question: 'Can a website handle payment plans or deposits?', answer: 'Yes. This one presents a twelve-month payment schedule as part of the product, with dates agreed upfront. Full online payment handling can be added where the business needs it.' },
    ],
  },
  {
    slug: 'liftr-co',
    project: 'LIFTR Co',
    status: 'client',
    title: 'Crane Hire Website Case Study | LIFTR Co',
    description:
      'How I designed and built the website for LIFTR Co, a nationwide crane hire and lifting company: service pages, a lift gallery, plant sales and WhatsApp quoting.',
    heading: 'A crane hire site',
    headingAccent: 'built for site managers.',
    intro:
      'LIFTR Co hire out mobile and spider cranes across South Africa, run glass and steel installations, and sell plant and access equipment. One business, several very different things to explain, and an enquiry process that had to work from a building site on a phone.',
    client: [
      { label: 'Client', value: 'LIFTR Co Pty Ltd' },
      { label: 'Industry', value: 'Crane hire and lifting' },
      { label: 'Based', value: 'Cape Town, serving all of South Africa' },
      { label: 'Scope', value: 'Design, build, SEO, launch' },
    ],
    brief:
      'The people who hire cranes are site managers, project managers and contractors, usually standing somewhere muddy with one hand free. They need to know within seconds whether you have the right machine, whether you can get it onto their site, and how fast they can get a price. Anything that makes them think is a reason to call the next company instead.',
    built: [
      { title: 'A page per machine type', text: 'Mobile cranes, spider cranes, crane trucks, cherry pickers and scissor lifts each get their own explanation, with capacities and reach stated plainly rather than buried in a brochure.' },
      { title: 'A gallery of completed lifts', text: 'Over a hundred photos and clips of real jobs. In this industry the proof that you have done it before is the entire sales pitch.' },
      { title: 'Plant and equipment for sale', text: 'A second business line with its own listings, specifications and enquiry route, kept separate from hire so neither confuses the other.' },
      { title: 'WhatsApp on every page', text: 'The fastest way to quote a lift is photos of the site. A WhatsApp button on every page turns that into a thirty-second exchange.' },
      { title: 'Built for search', text: 'Separate pages for each service and machine type, so searches like "spider crane hire" land on the page about spider cranes rather than a homepage.' },
    ],
    decisions: [
      { title: 'Lead with the machine, not the company', text: 'Nobody searching for a crane cares about the company history. The homepage opens with what can be hired and how big it is.' },
      { title: 'Photos over illustrations', text: 'Their own equipment on their own jobs, throughout. Stock photography in an industrial sector reads as a company with nothing to show.' },
      { title: 'Four ways to get a quote', text: 'Call, WhatsApp, site check and enquiry form, because different customers reach for different ones and losing an enquiry over a missing option is expensive.' },
    ],
    outcome:
      'LIFTR Co now have a site that explains a complicated hire fleet in a way a contractor can scan in under a minute, with the proof of past jobs doing the convincing and WhatsApp doing the quoting.',
    faqs: [
      { question: 'Do you build websites for plant and equipment hire companies?', answer: 'Yes. Hire businesses have specific needs: a catalogue of machines with real specifications, proof of past jobs, and a quoting route that works from a site rather than an office. LIFTR Co is a working example.' },
      { question: 'Can you build a site with a large photo gallery?', answer: 'Yes, and the trick is doing it without making the site slow. Images are compressed and loaded as needed, so a gallery of over a hundred photos still opens quickly on a phone.' },
      { question: 'How long did this project take?', answer: 'Design, build and launch for a site of this size typically runs a few weeks, depending on how quickly photos and specifications come together.' },
    ],
  },
  {
    slug: 'flexi-tours',
    project: 'Flexi Tours',
    status: 'client',
    title: 'Tour Operator Website Case Study | Flexi Tours Cape Town',
    description:
      'How I redesigned the Flexi Tours website: Cape Town day tours, safaris, packages, airport transfers and travel guides, with WhatsApp booking throughout.',
    heading: 'A tour operator site',
    headingAccent: 'that turns browsing into booking.',
    intro:
      'Flexi Tours run private and shared tours around Cape Town, plus safaris, multi-day packages and airport transfers. Their old site had the tours buried beneath a wall of blog posts, and visitors had to work to find what they could actually book.',
    client: [
      { label: 'Client', value: 'Flexi Tours' },
      { label: 'Industry', value: 'Tour operator and transfers' },
      { label: 'Based', value: 'Cape Town' },
      { label: 'Scope', value: 'Full redesign, build, launch' },
    ],
    brief:
      'Travel buyers compare. Someone planning a Cape Town trip has six tabs open and is deciding on price, what is included, and whether the company looks like it will actually show up at the hotel. The job was to answer all three faster than the other five tabs.',
    built: [
      { title: 'A browsable tour catalogue', text: 'Day tours, shared experiences, safaris and adventures laid out so a visitor can scan what is on offer instead of reading their way to it.' },
      { title: 'Transfer pricing in the open', text: 'Airport and inter-city transfer prices stated rather than hidden behind an enquiry, because the companies that hide pricing lose to the ones that do not.' },
      { title: 'Multi-day packages', text: 'Longer itineraries presented as proper products, with what is included day by day.' },
      { title: 'Travel guides that bring traffic', text: 'Guides on Cape Point, the Winelands, Table Mountain and Chapman\'s Peak, which pull in people searching those places and introduce them to the tours.' },
      { title: 'WhatsApp booking one tap away', text: 'International visitors and local bookers alike reach for WhatsApp. An enquiry is never more than one tap from anywhere on the site.' },
    ],
    decisions: [
      { title: 'Put the product above the content', text: 'The old site opened with blog posts. The new one opens with what you can book, and the guides support that rather than blocking it.' },
      { title: 'Show Cape Town, not icons', text: 'Full-bleed photography of the actual destinations. People book a feeling first and an itinerary second.' },
      { title: 'Plan my trip as the main action', text: 'A single clear action repeated throughout, rather than a scatter of competing buttons.' },
    ],
    outcome:
      'Flexi Tours went live on their own domain with their tours, packages and transfers at the front, guides feeding the top of the funnel, and WhatsApp carrying the enquiries.',
    faqs: [
      { question: 'Do you build websites for tour operators and travel agencies?', answer: 'Yes, and it is the sector I have done the most work in. Flexi Tours is a live client; Sure Penzance Travel, Lara Travel and Travel Delight are concept redesigns in my portfolio.' },
      { question: 'Can you add online booking and payments?', answer: 'Yes. Whether you need full online booking or a WhatsApp enquiry depends on your tours and how you handle availability, and we work that out before building.' },
      { question: 'Will a redesign lose my Google ranking?', answer: 'Not if it is done properly. Existing content and addresses are preserved and redirected, so the history you have built carries over to the new site.' },
    ],
  },
  {
    slug: 'emergency-plumber-website',
    project: 'Drip Dry Plumbing',
    status: 'concept',
    title: 'Plumber Website Design | Concept Case Study',
    description:
      'A concept website design for a family-run plumbing business, built around 24-hour call-outs, one-tap calling and the trust signals that win emergency jobs.',
    heading: 'A plumber\u2019s site',
    headingAccent: 'built for 2am.',
    intro:
      'Nobody browses for a plumber. They search when water is coming through a ceiling, they pick from the first few results, and they call. This concept is designed entirely around that moment: who you are, that you answer at night, and a phone number that is never more than a thumb away.',
    client: [
      { label: 'Business', value: 'Drip Dry Plumbing' },
      { label: 'Industry', value: 'Plumbing' },
      { label: 'Based', value: 'Roodepoort' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'Emergency trades have a particular problem: the customer is stressed, on a phone, and comparing three companies in under a minute. They are not reading your about page. They want to know that you cover their area, that you will actually come out tonight, and that the last person who called you was glad they did.',
    built: [
      { title: 'Call button fixed to the screen', text: 'On a phone the number follows you down the page. In an emergency the gap between deciding and dialling should be zero.' },
      { title: '24-hour call-outs stated at the top', text: 'The single most important fact about an emergency plumber, placed where it cannot be missed rather than halfway down a services list.' },
      { title: 'Services in plain language', text: 'Burst pipes, blocked drains, geysers, leak detection. The words customers actually type, not trade terminology.' },
      { title: 'Reviews doing the reassuring', text: 'Real ratings near the top, because a stranger vouching for you beats anything you can say about yourself.' },
      { title: 'Service areas spelled out', text: 'Which suburbs are covered, so nobody wastes a call and you waste no time on jobs too far out.' },
    ],
    decisions: [
      { title: 'Design for one hand and one thumb', text: 'Every important action sits in the lower half of the screen, where a thumb reaches without shifting grip.' },
      { title: 'Trust before selling', text: 'Years in business, number of jobs, Google rating, all above the fold. In a trade where people fear being overcharged, proof comes first.' },
      { title: 'No enquiry form on the homepage', text: 'A form is the wrong tool for an emergency. Call and WhatsApp are the actions; the form lives on the contact page for non-urgent work.' },
    ],
    outcome:
      'A concept that turns a plumbing website into what it should be: the shortest possible path between a panicking homeowner and a phone ringing.',
    faqs: [
      { question: 'Do you build websites for plumbers and trades?', answer: 'Yes. Trade websites have a specific job, which is to turn a search into a phone call as fast as possible. This concept and the JPM Plumbing & Electrical one both show that approach.' },
      { question: 'What should a plumber\u2019s website have on it?', answer: 'A phone number that is always visible, your hours and whether you do call-outs, the areas you cover, your services in the words customers use, and reviews. Everything else is secondary.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept I designed and built to show what the business could have. It was pitched to them rather than commissioned.' },
    ],
  },
  {
    slug: 'plumbing-electrical-website',
    project: 'JPM Plumbing & Electrical',
    status: 'concept',
    title: 'Trade Website with Quote Form | Concept Case Study',
    description:
      'A concept website for a combined plumbing and electrical business: services, before-and-after work, service areas, FAQs and a quote request form.',
    heading: 'Two trades,',
    headingAccent: 'one clear website.',
    intro:
      'A company doing both plumbing and electrical work has a positioning problem. Say too little and you look like a handyman; say too much and nobody knows what you actually specialise in. This concept splits the two cleanly and lets the completed work make the case.',
    client: [
      { label: 'Business', value: 'JPM Plumbing & Electrical' },
      { label: 'Industry', value: 'Plumbing and electrical' },
      { label: 'Based', value: 'Johannesburg' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'Unlike an emergency call-out, much of this work is planned: a rewire, a geyser replacement, a certificate of compliance. The customer has time to compare, which means they will read more and expect to see evidence. The site has to carry proof and make requesting a quote effortless.',
    built: [
      { title: 'Plumbing and electrical kept separate', text: 'Two clear paths from the homepage, so a customer with an electrical problem never has to wade through plumbing services.' },
      { title: 'Before and after projects', text: 'Photographs of finished work. In a trade people cannot assess, showing the standard is the entire argument.' },
      { title: 'A quote form that gets used', text: 'Short, with a photo upload, because a picture of the problem saves two phone calls.' },
      { title: 'Service areas and FAQs', text: 'The two things that generate the most time-wasting phone calls, answered on the page instead.' },
      { title: 'Compliance and certification visible', text: 'For electrical work this is non-negotiable to customers, and most trade sites bury it.' },
    ],
    decisions: [
      { title: 'Lead with completed work, not a stock photo', text: 'A real geyser installation beats a smiling model in overalls every time.' },
      { title: 'Let the FAQ do the filtering', text: 'Answering "do you issue a CoC" and "do you charge a call-out fee" upfront means better calls, not fewer.' },
      { title: 'One form, reachable from everywhere', text: 'Rather than scattering different enquiry routes, every call to action points at the same quote request.' },
    ],
    outcome:
      'A concept showing how a two-trade business can look specialised in both, with finished work carrying the credibility and a quote request always one click away.',
    faqs: [
      { question: 'Can a website cover two different trades without looking confused?', answer: 'Yes, if the two are separated from the homepage onwards rather than merged into one services list. This concept shows that structure.' },
      { question: 'Should a trade website have a quote form or just a phone number?', answer: 'Both, used for different things. Emergencies need a phone number; planned work suits a form, particularly one that lets someone attach a photo of the problem.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept I designed and built to pitch to the business rather than a commissioned job.' },
    ],
  },
  {
    slug: 'travel-agency-website',
    project: 'Sure Penzance Travel',
    status: 'concept',
    title: 'Travel Agency Website Design | Concept Case Study',
    description:
      'A concept website design for an established travel agency: a full-screen destination slideshow, hand-picked holiday specials and corporate travel services.',
    heading: 'A travel agency site',
    headingAccent: 'that sells the destination.',
    intro:
      'Travel agencies compete with booking sites that have endless budgets and no personality. What an agency has instead is judgement: somebody who has been there, knows which hotel is worth it, and will answer the phone when a flight is cancelled. This concept puts that front and centre.',
    client: [
      { label: 'Business', value: 'Sure Penzance Travel' },
      { label: 'Industry', value: 'Travel agency' },
      { label: 'Based', value: 'Alberton' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'An established agency with a long client list and a website that did not reflect it. The job was to make it look like a place that plans serious trips, while keeping the specials, which are what actually drive enquiries, easy to find and easy to act on.',
    built: [
      { title: 'A full-screen destination slideshow', text: 'Travel is sold on feeling first. Large photography of real destinations opens the site rather than a form.' },
      { title: 'Hand-picked holiday specials', text: 'Current deals as proper cards with price and dates, because this is what returning visitors come back to check.' },
      { title: 'Corporate travel given its own route', text: 'Business travel buyers have nothing in common with someone booking a honeymoon, so they get their own path.' },
      { title: 'A human face on the agency', text: 'Who you will be dealing with, which is the one thing a booking site can never offer.' },
      { title: 'Enquiry rather than checkout', text: 'The sale happens in conversation, so every card leads to a short enquiry rather than a cart.' },
    ],
    decisions: [
      { title: 'Photography over interface', text: 'Big images, minimal chrome. An agency site competing on warmth should not look like a flight comparison tool.' },
      { title: 'Specials above the fold on return visits', text: 'The deals are the hook, so they sit high rather than behind a menu.' },
      { title: 'Leisure and corporate split early', text: 'Two audiences, two journeys, decided on the homepage.' },
    ],
    outcome:
      'A concept that gives an established agency a site matching its experience, leading with destinations and letting the specials do the converting.',
    faqs: [
      { question: 'Do you build websites for travel agencies?', answer: 'It is the sector I have done the most work in. Flexi Tours is a live client; this, Lara Travel and Travel Delight are concept redesigns showing different angles on the same industry.' },
      { question: 'What makes a travel website convert?', answer: 'Strong photography, current specials that are easy to find, pricing that is not hidden, and a short enquiry route. Travel buyers compare across tabs, so anything that slows them down loses them.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept redesign I built to pitch to the agency, not a commissioned project.' },
    ],
  },
  {
    slug: 'corporate-travel-website',
    project: 'Lara Travel',
    status: 'concept',
    title: 'Corporate Travel Website Design | Concept Case Study',
    description:
      'A concept website for a travel agency covering corporate, group and leisure travel, with destination guides, team profiles and Google reviews.',
    heading: 'Corporate travel,',
    headingAccent: 'without the brochure feel.',
    intro:
      'Corporate travel is bought on reliability, not romance. A procurement manager booking flights for twelve staff wants to know you will handle a 3am change without drama. This concept is built for that buyer while still serving the leisure side of the business.',
    client: [
      { label: 'Business', value: 'Lara Travel' },
      { label: 'Industry', value: 'Corporate, group and leisure travel' },
      { label: 'Based', value: 'Johannesburg' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'Three audiences through one front door: companies booking business travel, groups organising a trip together, and individuals planning a holiday. Each wants something different, and a single homepage trying to please all three ends up convincing none of them.',
    built: [
      { title: 'Three clear routes from the homepage', text: 'Corporate, group and leisure, chosen in the first few seconds rather than guessed at.' },
      { title: 'Destination guides', text: 'Useful content that brings in search traffic from people researching a trip before they are ready to book.' },
      { title: 'Team profiles', text: 'Named consultants with photographs. Corporate buyers want to know who picks up the phone.' },
      { title: 'Google reviews on the page', text: 'Pulled through rather than retyped, so they stay current and are visibly genuine.' },
      { title: 'A corporate enquiry built for procurement', text: 'Different questions, different tone, different expectations from a holiday enquiry.' },
    ],
    decisions: [
      { title: 'Confidence over wanderlust', text: 'Restrained design and clear structure. Corporate buyers read sunset photography as a consumer brand, which costs credibility.' },
      { title: 'Guides as the top of the funnel', text: 'Most people search a destination long before they search an agency. The guides catch them early.' },
      { title: 'Show the people', text: 'The whole argument for an agency over a booking site is that a person handles it. So show the people.' },
    ],
    outcome:
      'A concept that serves a corporate buyer and a holiday booker from the same site without diluting either, with guides pulling in traffic and real reviews closing the gap.',
    faqs: [
      { question: 'How is a corporate travel website different from a leisure one?', answer: 'The buyer is different. Corporate wants reliability, named contacts, clear process and fast response. Leisure wants inspiration and price. Trying to do both with the same page tends to fail at both.' },
      { question: 'Can you pull live Google reviews onto a website?', answer: 'Yes. Showing them live rather than retyping keeps them current, and visitors can tell the difference.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept redesign built to pitch to the agency rather than a commissioned job.' },
    ],
  },
  {
    slug: 'group-travel-website',
    project: 'Travel Delight',
    status: 'concept',
    title: 'Group Travel Website Design | Concept Case Study',
    description:
      'A concept website for a group travel specialist planning choir, school and family tours, with featured journeys, a destinations map and trip galleries.',
    heading: 'Group tours,',
    headingAccent: 'sold to the organiser.',
    intro:
      'Group travel has an unusual customer: one person organising a trip for thirty others, who will be blamed personally if it goes wrong. They are not buying a holiday, they are buying the confidence to stand up in front of a committee and recommend you.',
    client: [
      { label: 'Business', value: 'Travel Delight' },
      { label: 'Industry', value: 'Group and educational travel' },
      { label: 'Based', value: 'Johannesburg' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'Choir tours, school trips and extended family travel all run on the same anxiety: a lot of people, a lot of money, one organiser carrying the risk. The site has to show previous groups coming home happy, and make the first conversation easy to start.',
    built: [
      { title: 'Featured journeys as full itineraries', text: 'Day by day, with what is included, because an organiser has to present this to other people.' },
      { title: 'A destinations map', text: 'Where they have taken groups before, shown geographically. It communicates range faster than a list.' },
      { title: 'Galleries from previous trips', text: 'Real groups on real tours. For an organiser weighing up the risk, this is the strongest evidence available.' },
      { title: 'Built around group types', text: 'Choirs, schools and families each have different concerns, so each gets its own path.' },
      { title: 'An enquiry suited to planning', text: 'Group size, rough dates and purpose, which is what actually starts a useful conversation.' },
    ],
    decisions: [
      { title: 'Cinematic, but with substance underneath', text: 'Big imagery to carry the feeling, immediately followed by detail the organiser needs to justify the choice.' },
      { title: 'Lead with past groups, not destinations', text: 'The destination is rarely the question. Whether you can look after thirty people is.' },
      { title: 'No pricing, deliberately', text: 'Group pricing depends on numbers and dates. Showing a figure that cannot hold creates a worse conversation than none.' },
    ],
    outcome:
      'A concept aimed squarely at the person organising the trip, with previous groups providing the reassurance and itineraries detailed enough to forward to a committee.',
    faqs: [
      { question: 'Do you build websites for group and educational travel?', answer: 'Yes. Group travel has a distinct buyer, the organiser, and sites that address them directly work far better than ones written for an individual traveller.' },
      { question: 'Should a travel website show prices?', answer: 'For fixed products, yes. For group travel, where price depends on numbers and dates, a figure that cannot be honoured usually causes more problems than it solves.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept redesign I built to pitch to the business rather than a commissioned project.' },
    ],
  },
  {
    slug: 'event-hire-website',
    project: 'Flexi Hire',
    status: 'concept',
    title: 'Event & Tent Hire Website Design | Concept Case Study',
    description:
      'A concept website for a tent and event furniture hire company: hire catalogue, ready-made seating packages and quick WhatsApp quotes.',
    heading: 'An event hire site',
    headingAccent: 'that quotes in a tap.',
    intro:
      'Someone planning a wedding or a function is juggling a venue, caterers, furniture and a budget that keeps moving. They are getting quotes from four hire companies at once. The one that answers fastest, with the clearest pricing, usually wins the job.',
    client: [
      { label: 'Business', value: 'Flexi Hire' },
      { label: 'Industry', value: 'Tent and event furniture hire' },
      { label: 'Based', value: 'Centurion' },
      { label: 'Type', value: 'Concept redesign' },
    ],
    brief:
      'Hire businesses lose work to slow quoting. The customer has a date, a headcount and a budget, and wants a number. Anything that makes them wait or fill in a long form sends them to a competitor who replied in ten minutes.',
    built: [
      { title: 'A browsable hire catalogue', text: 'Tents, tables, chairs, linen and decor with photographs and capacities, so people can see what they are getting.' },
      { title: 'Ready-made packages', text: 'Seating for 50, 100 or 200 priced as a bundle. Most customers do not know what they need item by item.' },
      { title: 'WhatsApp quoting', text: 'A tap sends an enquiry with the items already attached, turning a quote into a short conversation.' },
      { title: 'Availability made plain', text: 'Hire is a date business. Asking for the date first avoids quoting on stock that is already out.' },
      { title: 'Real events as the gallery', text: 'Set-ups at actual functions, which shows scale far better than a product photo on white.' },
    ],
    decisions: [
      { title: 'Packages before individual items', text: 'A customer planning their first event wants a starting point, not a parts list.' },
      { title: 'Prices where possible', text: 'Even indicative pricing filters out the wrong enquiries and builds trust with the right ones.' },
      { title: 'WhatsApp over a quote form', text: 'Hire enquiries involve back and forth about dates and numbers. A chat suits that; an email thread does not.' },
    ],
    outcome:
      'A concept built around the thing that decides hire jobs: how quickly and clearly you can turn a date and a headcount into a number.',
    faqs: [
      { question: 'Do you build websites for hire companies?', answer: 'Yes. Hire businesses need a catalogue with real specifications, package options, and a fast quoting route. This concept and the LIFTR Co crane hire project both show that.' },
      { question: 'Should a hire company show prices online?', answer: 'Where possible, yes, at least as a starting range. Hidden pricing costs you the customers who were comparing, and they are most of them.' },
      { question: 'Is this a real client project?', answer: 'No. This is a concept I designed and built to pitch to the business, not a commissioned job.' },
    ],
  },
]
