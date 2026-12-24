import type { NavItem } from './content'

// ─── Navigation ─────────────────────────────────────────────────────────────

export type NavGroup = { label: string; href?: string; items?: NavItem[] }

export const NAV: NavGroup[] = [
  {
    label: 'Product',
    items: [
      { label: 'Climate-tech', href: '#/product/climate-tech', description: 'AI for flood response and environmental monitoring.' },
      { label: 'Accessibility', href: '#/product/accessibility', description: 'Tools that open education and work to everyone.' },
      { label: 'Fintech', href: '#/product/fintech', description: 'AI checks that run before money moves.' },
      { label: 'Incoming', href: '#/product/incoming', description: 'What we are building next.' },
    ],
  },
  {
    label: 'Research',
    items: [
      { label: 'Overview', href: '#/research', description: 'How we work, and the questions we ask.' },
      { label: 'Ongoing', href: '#/research/ongoing', description: 'Active projects and open questions.' },
      { label: 'Publications', href: '#/research/publications', description: 'Papers, reports, datasets and code.' },
    ],
  },
  {
    label: 'Team',
    items: [
      { label: 'Co-founders', href: '#/team/co-founders', description: 'The people who started Odylytics.' },
      { label: 'Partners', href: '#/team/partners', description: 'Universities and companies we build with.' },
      { label: 'Resources', href: '#/team/resources', description: 'Press kit, brand assets and contacts.' },
    ],
  },
  { label: 'Blog', href: '#/blog' },
]

// ─── Home ───────────────────────────────────────────────────────────────────

export const HOME_HERO = {
  eyebrow: 'AI firm',
  title: ['AI that works', 'when it matters'],
  // The hero's last word is an orange rotator (English only); the first entry is the headline default.
  rotatingWords: ['matters', 'counts', 'adapts', 'protects'],
  lead: 'We build AI for flood rescue, accessibility and safer payments.',
  cue: 'Scroll',
}

export const HOME_PILLARS = [
  {
    index: '01',
    label: 'Product',
    title: 'Eight solutions, five with a working version',
    text: 'AquaGuard, EnableCode, Includio, Innate and Movago can be shown today. AirGuard, RooMie and HearWork are in early development.',
    href: '#/product/climate-tech',
    cta: 'Explore products',
  },
  {
    index: '02',
    label: 'Research',
    title: 'Tested with the people affected',
    text: 'University labs and advisors help us check an idea before we build it, and the people who live with the problem try it before we ship.',
    href: '#/research',
    cta: 'Read our research',
  },
  {
    index: '03',
    label: 'Impact',
    title: 'Six prizes since 2025',
    text: 'MoMo Tech Contest, KTC Business Hackathon, EPICS, Fessior DevCamp, Bach Khoa Innovation and the OISP Presentation Contest.',
    href: '#/blog',
    cta: 'Read the latest news',
  },
]

export const HOME_BAND = {
  label: 'Impact',
  title: 'AquaGuard in numbers.',
  text: 'AquaGuard, our first platform, puts flood victims, rescue teams and coordinators on one live map.',
}

export const HOME_CLOSING = {
  title: 'Have a problem AI could help with?',
  text: 'Tell us who is affected and what you have tried so far. We also answer partnership, research and press questions.',
}

export const HOME_WORK = {
  title: 'Work with Odylytics',
  text: 'Odylytics is a student-founded AI firm based in Ho Chi Minh City. Our team spans engineering, product design and marketing, and we collaborate with universities in Vietnam, Australia, the United States, France and Canada.',
  image: '/assets/gallery/team-working.webp',
  cta: 'Meet the team',
}

// ─── Product ────────────────────────────────────────────────────────────────

export type ProductGroupId = 'climate-tech' | 'accessibility' | 'fintech' | 'incoming'

export type ProductGroup = {
  id: ProductGroupId
  label: string
  title: string
  lead: string
  /** Solution ids from content.ts SOLUTIONS shown on the page. */
  solutions: string[]
  /** Solution ids whose card shows a 'status' other than live; the key is the solution id. */
  status: Record<string, string>
  problem: { label: string; title: string; text: string }[]
  /** Shown in the home Product frame: a looping demo reel, or the poster alone when there is no video. */
  demo?: { video?: string; poster: string }
}

export const PRODUCT_GROUPS: Record<ProductGroupId, ProductGroup> = {
  'climate-tech': {
    id: 'climate-tech',
    label: 'Product · Climate-tech',
    title: 'AI for flood response and air quality.',
    lead: 'Floods and air pollution do the most harm where information arrives late. Our tools put community reports and sensor data in front of the people who have to act on them.',
    solutions: ['aquaguard', 'airguard'],
    status: { aquaguard: 'Pilot', airguard: 'Incoming' },
    problem: [
      { label: 'The problem', title: 'Rescue starts with knowing where.', text: 'During floods, requests for help arrive through calls and social posts. Coordinators lack a single, trusted picture of who needs what, and where.' },
      { label: 'Our approach', title: 'One live map for everyone involved.', text: 'Victims send SOS requests, rescue teams see them on a live flood map and coordinators dispatch from the same view. It runs on web and mobile.' },
      { label: 'Evidence', title: 'Tested in Vietnam’s flood season.', text: 'AquaGuard has won 1st prize at the OISP Presentation Contest and the EPICS 8th Competition, and 2nd prize at Bach Khoa Innovation.' },
    ],
    demo: { video: '/assets/products/aquaguard-demo.mp4', poster: '/assets/products/aquaguard-cover.webp' },
  },
  accessibility: {
    id: 'accessibility',
    label: 'Product · Accessibility',
    title: 'Tools that open education and work to everyone.',
    lead: 'Coding without a keyboard, and interview practice for autistic candidates. We build these tools with the people who will use them.',
    solutions: ['enablecode', 'includio', 'hearwork'],
    status: { enablecode: 'Prototype', includio: 'MVP', hearwork: 'Incoming' },
    problem: [
      { label: 'The problem', title: 'Standard tools assume standard bodies.', text: 'Keyboards, mice and interview rooms shut out people with upper-limb disabilities or autism before their skills are ever seen.' },
      { label: 'Our approach', title: 'Adapt the interface to the person.', text: 'EnableCode turns head movement into cursor control for drag-and-drop coding. Includio lets candidates rehearse interviews with AI as often as they like.' },
      { label: 'Evidence', title: 'One prize and one working MVP.', text: 'EnableCode won 1st prize at Fessior DevCamp 2026 Prometheus, and Includio reached a working MVP at the RMIT ADC Hackathon 2026.' },
    ],
    demo: { video: '/assets/products/enablecode-demo.mp4', poster: '/assets/products/enablecode-cover.webp' },
  },
  fintech: {
    id: 'fintech',
    label: 'Product · Fintech',
    title: 'AI checks before money moves.',
    lead: 'A stolen PIN or a wrong invoice is easiest to stop before the payment leaves. We build tools that check first, explain why and leave the final decision to people.',
    solutions: ['innate', 'movago'],
    status: { innate: 'Prototype', movago: 'Prototype' },
    problem: [
      { label: 'The problem', title: 'Correct is not the same as genuine.', text: 'A wallet can tell that six digits are right, not who typed them. A finance team can see an invoice total, not which line was overcharged.' },
      { label: 'Our approach', title: 'Check first, then explain why.', text: 'Innate scores the rhythm of each PIN entry and recommends the next check. Movago matches every invoice line with the shipment file and the approved rate card, and shows its sources.' },
      { label: 'Evidence', title: 'Recognised by judges, still in testing.', text: 'Innate won 2nd prize at MoMo Tech Contest 2026 and Movago won 1st prize at KTC Business Hackathon 2026. Innate has been measured on public data, and Movago runs on simulated invoices.' },
    ],
    demo: { poster: '/assets/news/innate-home.webp' },
  },
  incoming: {
    id: 'incoming',
    label: 'Product · Incoming',
    title: 'What we are building next.',
    lead: 'Three more solutions are in early development. We publish the details once there is something to try.',
    solutions: ['airguard', 'roomie', 'hearwork'],
    status: { airguard: 'Exploring', roomie: 'Exploring', hearwork: 'Exploring' },
    problem: [],
  },
}

export const INCOMING_STAGES = [
  { label: 'Exploring', text: 'We talk to the people affected and map the problem. Nothing is built yet.' },
  { label: 'Prototyping', text: 'A first working version is tested with a small group, often at a hackathon or lab.' },
  { label: 'Piloting', text: 'A partner organisation uses the product in a real setting and we measure what happens.' },
]

// ─── Research ───────────────────────────────────────────────────────────────

export const RESEARCH_INTRO = {
  label: 'Research',
  title: 'Research at Odylytics.',
  lead: 'What we are studying, how far each project has got and what we have found so far.',
}

// TODO(content): confirm principles and areas with the founders and advisors.
export const RESEARCH_PRINCIPLES = [
  { index: '01', title: 'Ask precise questions', text: 'Every piece of work starts with a question we can state in one sentence and a way to know when we have answered it.' },
  { index: '02', title: 'Test with those affected', text: 'The people who live with a problem help design and judge the experiments, not just the final result.' },
  { index: '03', title: 'Keep humans in the loop', text: 'Our systems support decisions. People stay in charge, and we say clearly what the AI cannot do.' },
  { index: '04', title: 'Share what we learn', text: 'We publish methods and results, and data and code when partners allow it, and credit everyone who contributed.' },
]


// ─── Team ───────────────────────────────────────────────────────────────────

export const PARTNER_NOTES: Record<string, string> = {
  'University of Technology Sydney': 'Two advisors from the School of Computer Science and the AI Intelligence Drone Lab guide our strategy and research.',
  'Ho Chi Minh City University of Technology': 'Our home university: advisors from the Faculty of Environment and the Faculty of Computer Science and Engineering, and host of Bach Khoa Innovation.',
  'Arizona State University': 'Co-organiser of the EPICS competition in Vietnam, where AquaGuard won first prize.',
  'RMIT University': 'Host of the ADC Hackathon where Includio became a working MVP.',
  'Sorbonne Université': 'Academic partner.',
  'Université Laval': 'Community advisor and supporter of AquaGuard from Québec.',
  Dow: 'Co-organiser of the EPICS competition in Vietnam.',
  'Leave a Nest': 'Organiser of the TECH PLANTER Vietnam 2026 Demo Day.',
  TechPlanter: 'Deep-tech accelerator programme where we presented AquaGuard.',
}

export const TEAM_PAGE = {
  label: 'Team · Co-founders',
  title: 'Five co-founders, all students.',
  lead: 'Odylytics was started by five co-founders across product, engineering, design and marketing, with advisors from four universities.',
}

/** Text tiles between the portraits on the co-founders grid, in order. */
export const TEAM_NOTES = [
  {
    title: 'Student-founded',
    meta: 'UTS × HCMUT · Ho Chi Minh City',
    text: 'Five co-founders across product, engineering, design and marketing, building AI for flood response, accessibility and safer payments while still at university.',
  },
  {
    title: 'Research-grounded',
    meta: 'Tested with the people affected',
    text: 'University labs and advisors help us check an idea before we build it, and the people who live with the problem try it before we ship.',
  },
]

export const PARTNERS_PAGE = {
  label: 'Team · Partners',
  title: 'Built with universities.',
  lead: 'Our partners give us advisors, places to test, stages and funding. We bring working products and the people who build them.',
}

export const RESOURCES_PAGE = {
  label: 'Team · Resources',
  title: 'Press kit and brand assets.',
  lead: 'Everything journalists, partners and organisers need to write about Odylytics accurately.',
  boilerplate:
    'Odylytics is an AI firm that designs, builds and ships digital solutions. Founded by five students in Ho Chi Minh City, it builds research-grounded products for climate resilience, accessibility and fintech, including AquaGuard for flood rescue coordination, EnableCode for hands-free coding education, Includio for inclusive hiring and Innate for wallet security.',
  assets: [
    { name: 'Wordmark, black', file: '/assets/brand/odylytics-wordmark.svg', note: 'For light backgrounds' },
    { name: 'Wordmark, white', file: '/assets/brand/odylytics-wordmark-dark.svg', note: 'For dark backgrounds' },
    { name: 'Symbol, black', file: '/assets/brand/odylytics-symbol.svg', note: 'For light backgrounds' },
    { name: 'Symbol, white', file: '/assets/brand/odylytics-symbol-dark.svg', note: 'For dark backgrounds' },
  ],
  coverage: [
    { source: 'Thanh Niên', title: 'Students build a flood-warning and rescue-support system on a mobile platform', href: 'https://www.vietnam.vn/en/sinh-vien-lam-he-thong-canh-bao-lu-ho-tro-cuu-ho-tren-nen-tang-di-dong' },
  ],
  facts: [
    // TODO(content): add a 'Founded' row once the date is confirmed.
    { k: 'Headquarters', v: 'Ho Chi Minh City, Vietnam' },
    { k: 'Co-founders', v: '5' },
    { k: 'Products', v: '8 (5 with a working version)' },
    { k: 'Press contact', v: 'odylytics@gmail.com' },
  ],
}

// ─── Contact ────────────────────────────────────────────────────────────────

export const CONTACT_PURPOSES = ['Partnership', 'Pilot or product enquiry', 'Research collaboration', 'Press', 'Careers', 'Other']

// ─── Legal & trust ──────────────────────────────────────────────────────────

export type LegalGroup = 'Core legal' | 'Your data' | 'AI and security' | 'Access and company'

/** Titles and summaries only. The text of each policy is in legal.docs.ts, so it stays out of the main bundle. */
export type LegalEntry = { slug: string; title: string; summary: string; group: LegalGroup }

const entry = (slug: string, title: string, summary: string, group: LegalGroup): LegalEntry => ({ slug, title, summary, group })

export const LEGAL_ENTRIES: LegalEntry[] = [
  entry('terms', 'Terms of Use', 'The rules for using this website and our content.', 'Core legal'),
  entry('privacy', 'Privacy Policy', 'What personal data we collect, why, and your rights.', 'Core legal'),
  entry('cookies', 'Cookie Policy', 'What this site stores on your device and how to control it.', 'Core legal'),
  entry('acceptable-use', 'Acceptable Use Policy', 'What you may and may not do on our site and products.', 'Core legal'),
  entry('data-requests', 'Data requests', 'Access, correct or delete your data, and how long it takes.', 'Your data'),
  entry('retention', 'Data retention', 'How long we keep each kind of data.', 'Your data'),
  entry('subprocessors', 'Sub-processors', 'The services that process data on our behalf.', 'Your data'),
  entry('dpa', 'Data Processing Addendum', 'Terms for partners whose data we process in pilots.', 'Your data'),
  entry('responsible-ai', 'Responsible AI', 'The principles behind how we build and use AI.', 'AI and security'),
  entry('ai-transparency', 'AI transparency', 'Where AI is used in each product, and its limits.', 'AI and security'),
  entry('security', 'Security', 'How we protect data and respond to incidents.', 'AI and security'),
  entry('disclosure', 'Responsible disclosure', 'How to report a vulnerability to us.', 'AI and security'),
  entry('accessibility', 'Accessibility statement', 'Our accessibility goals and known gaps.', 'Access and company'),
  entry('notice', 'Legal notice', 'Who operates this site and how to reach us.', 'Access and company'),
]

export const LEGAL_GROUPS: LegalGroup[] = ['Core legal', 'Your data', 'AI and security', 'Access and company']

// ─── Footer ─────────────────────────────────────────────────────────────────

const legalLink = (slug: string): NavItem => ({ label: LEGAL_ENTRIES.find((item) => item.slug === slug)?.title ?? slug, href: `#/legal/${slug}` })

export const FOOTER_COLUMNS: { heading: string; links: NavItem[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Climate-tech', href: '#/product/climate-tech' },
      { label: 'Accessibility', href: '#/product/accessibility' },
      { label: 'Fintech', href: '#/product/fintech' },
      { label: 'Incoming', href: '#/product/incoming' },
    ],
  },
  {
    heading: 'Research',
    links: [
      { label: 'Overview', href: '#/research' },
      { label: 'Ongoing', href: '#/research/ongoing' },
      { label: 'Publications', href: '#/research/publications' },
    ],
  },
  {
    heading: 'Team',
    links: [
      { label: 'Co-founders', href: '#/team/co-founders' },
      { label: 'Partners', href: '#/team/partners' },
      { label: 'Resources', href: '#/team/resources' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Blog', href: '#/blog' },
      { label: 'Get in touch', href: '#/contact' },
      { label: 'Press kit', href: '#/team/resources' },
      { label: 'Member login', href: '#/login' },
    ],
  },
  {
    heading: 'Legal',
    links: [legalLink('terms'), legalLink('privacy'), legalLink('cookies'), legalLink('acceptable-use'), legalLink('notice')],
  },
  {
    heading: 'Your data',
    links: [legalLink('data-requests'), legalLink('retention'), legalLink('subprocessors'), legalLink('dpa')],
  },
  {
    heading: 'AI and security',
    links: [legalLink('responsible-ai'), legalLink('ai-transparency'), legalLink('security'), legalLink('disclosure'), legalLink('accessibility')],
  },
]

export const FOOTER_STATEMENT =
  'AquaGuard, EnableCode, Includio, Innate, Movago, AirGuard, RooMie and HearWork are products of Odylytics. Awards and press coverage are credited to their organisers and publishers. Some products are in pilot or prototype stage and features may change. AquaGuard supports decisions and does not replace official emergency services or warnings.'
