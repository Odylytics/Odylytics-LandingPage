export type NavItem = { label: string; href: string; description?: string }

export type Solution = {
  /** True while real copy is missing: the card shows an 'Updating soon' frame. */
  soon?: boolean
  id: string
  name: string
  logo: string | null
  oneLiner: string
  /** 2–3 sentence project summary shown on the solution card. */
  description: string
  category: string
  flagship: boolean
  /** Showcase cover photo; the logo on a plain surface is shown when missing. */
  image?: string
}

export type RecognitionType = 'AWARD' | 'CERTIFICATION' | 'ACCELERATOR'

export type Recognition = {
  type: RecognitionType
  /** Competition placing shown in the medal badge when there is no issuer logo, e.g. '1st'. */
  place?: string
  title: string
  issuer: string
  year?: string
  context?: string
  issuerLogo: string | null
  /** Photo of the award moment; a framed placeholder is shown until set. */
  image?: string | null
  /** Link to the press article or announcement. */
  href?: string | null
}

export type RecognitionGroup = {
  solutionId: string
  solutionName: string
  items: Recognition[]
}

export type Partner = {
  name: string
  type: string
  logo: string | null
}

export type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  avatar: string | null
  solution: string
}

export type Advisor = {
  name: string
  /** Advisory role, e.g. 'Strategic Advisor'. */
  role: string
  /** Position and institution. */
  affiliation: string
}

/** One line in a profile list: what, where, when. */
export type ProfileRow = { title: string; org: string; note?: string }

export type ProfileLinkLabel = 'LinkedIn' | 'GitHub' | 'Portfolio' | 'Facebook' | 'Email'

/**
 * Every profile page has the same four sections (About, Focus, Background, Highlights), so keep each
 * field to the length noted here. If something does not fit, link to the member's portfolio instead.
 */
export type TeamMember = {
  name: string
  role: string
  /** One sentence, about 20 words. */
  bio: string
  photo: string | null
  /** URL slug of the member's own profile page: #/team/<slug>. */
  slug: string
  /** One-word title shown under the portrait, e.g. 'CEO'. */
  shortRole: string
  /** One paragraph, two or three short sentences. */
  about: string
  /** Exactly three responsibilities, one line each, verb first, no full stop. */
  focus: [string, string, string]
  /** Up to four rows: the Odylytics role first, then other roles newest first, then education. */
  background: ProfileRow[]
  /** Up to four rows: papers and talks first, then prizes. */
  highlights: ProfileRow[]
  /** Shown in a fixed order; leave out what does not exist. */
  links: Partial<Record<ProfileLinkLabel, string>>
}

export type PostCategory = 'Awards' | 'Press' | 'Milestones' | 'Product'

export type Post = {
  id: string
  title: string
  excerpt: string
  category: PostCategory
  /** Display date, e.g. 'March 2026'. Omitted until confirmed. */
  date?: string
  /** Cover image; a branded placeholder is shown until set. */
  image?: string | null
  /** External article / announcement link. */
  href?: string | null
  /** Link label when `href` is not an article, e.g. a product site. Defaults to 'Read article'. */
  cta?: string
  source?: string
  featured?: boolean
  /** Full article. When set, the card opens the post's own page (#/blog/<id>) and `href` becomes the button there. */
  body?: { heading?: string; text: string[] }[]
}

export const BRAND = {
  wordmark: '/assets/brand/odylytics-wordmark.svg',
  wordmarkDark: '/assets/brand/odylytics-wordmark-dark.svg',
  symbol: '/assets/brand/odylytics-symbol.svg',
  symbolDark: '/assets/brand/odylytics-symbol-dark.svg',
}

// ─── 2. Core Digital Solutions ──────────────────────────────────────────────

export const SOLUTIONS: Solution[] = [
  {
    id: 'aquaguard',
    name: 'AquaGuard',
    logo: '/assets/solutions/aquaguard.png',
    oneLiner: 'Real-time flood rescue coordination for victims, rescue teams and coordinators.',
    description:
      'Victims send SOS requests, rescue teams see them on a live flood map, and coordinators dispatch help from one shared view. Built for web and mobile and tested in Vietnam’s flood season.',
    category: 'Disaster response',
    flagship: true,
    image: '/assets/gallery/epics-first-place.jpg',
  },
  {
    id: 'airguard',
    name: 'AirGuard',
    logo: '/assets/solutions/airguard.png',
    oneLiner: 'Accessible air-quality monitoring for healthier cities.',
    soon: true,
    description: '',
    category: 'Environment',
    flagship: false,
  },
  {
    id: 'enablecode',
    name: 'EnableCode',
    logo: '/assets/solutions/enablecode.png',
    oneLiner: 'Hands-free, drag-and-drop coding for people with upper-limb disabilities.',
    description:
      'A webcam tracks the learner’s head, so gestures move the cursor and click blocks. Programs are assembled by drag and drop, which makes coding possible without a keyboard or mouse.',
    category: 'Inclusive education',
    flagship: true,
    image: '/assets/gallery/fessior-devcamp-prometheus.jpg',
  },
  {
    id: 'roomie',
    name: 'RooMie',
    logo: '/assets/solutions/roomie.png',
    oneLiner: '',
    soon: true,
    description: '',
    category: '',
    flagship: false,
  },
  {
    id: 'includio',
    name: 'Includio',
    logo: '/assets/solutions/includio.png',
    oneLiner: 'AI interview practice for autistic candidates.',
    description:
      'Includio simulates job interviews with AI. It writes questions from the job description and the candidate’s profile, so candidates can practise as often as they like without a real HR interviewer.',
    category: 'Inclusive hiring',
    flagship: false,
    image: '/assets/news/includio-rmit-hackathon.webp',
  },
  {
    id: 'innate',
    name: 'Innate',
    logo: '/assets/solutions/innate.png',
    oneLiner: 'Silent owner verification for digital wallets.',
    description:
      'Innate scores how a PIN is typed: how long each key is held, the pause between keys and where the finger lands. It flags bots and strangers who know the PIN, recommends the next check and gives the reason. The wallet keeps the final decision.',
    category: 'Digital security',
    flagship: false,
    image: '/assets/news/innate-home.webp',
  },
  {
    id: 'movago',
    name: 'Movago',
    logo: null,
    oneLiner: 'Freight invoices checked line by line before they are paid.',
    description:
      'Movago matches each invoice against the shipment file and the approved rate card, recalculates the charges and shows every discrepancy with its sources. It never approves a payment; that stays with the finance team.',
    category: 'Logistics finance',
    flagship: false,
    image: '/assets/news/movago-ktc-hackathon.jpg',
  },
  {
    id: 'hearwork',
    name: 'HearWork',
    logo: '/assets/solutions/hearwork.png',
    oneLiner: '',
    soon: true,
    description: '',
    category: '',
    flagship: false,
  },
]

// ─── 4. Awards & Certifications ─────────────────────────────────────────────

// TODO(content): press links (`href`) and issuer logos.
export const RECOGNITION: RecognitionGroup[] = [
  {
    solutionId: 'innate',
    solutionName: 'Innate',
    items: [
      {
        type: 'AWARD', place: '2nd', title: '2nd Prize', issuer: 'MoMo Tech Contest', year: '2026',
        issuerLogo: null, image: '/assets/news/innate-momo-tech-contest.webp', href: 'https://techday.momo.vn/',
      },
    ],
  },
  {
    solutionId: 'movago',
    solutionName: 'Movago',
    items: [
      {
        type: 'AWARD', place: '1st', title: '1st Prize', issuer: 'KTC Business Hackathon', year: '2026',
        issuerLogo: null, image: '/assets/news/movago-ktc-hackathon.jpg', href: null,
      },
    ],
  },
  {
    solutionId: 'aquaguard',
    solutionName: 'AquaGuard',
    items: [
      {
        type: 'AWARD', place: '1st', title: '1st Prize', issuer: 'OISP Presentation Contest', year: '2025',
        issuerLogo: null, image: '/assets/gallery/oisp-presentation-contest.jpg', href: null,
      },
      {
        type: 'AWARD', place: '1st', title: '1st Prize', issuer: 'EPICS 8th Competition (ASU & Dow Vietnam)', year: '2026',
        issuerLogo: null, image: '/assets/gallery/epics-first-place.jpg', href: null,
      },
      {
        type: 'AWARD', place: '2nd', title: '2nd Prize', issuer: 'Bach Khoa Innovation', year: '2026',
        issuerLogo: null, image: '/assets/gallery/bach-khoa-innovation.jpg', href: null,
      },
    ],
  },
  {
    solutionId: 'enablecode',
    solutionName: 'EnableCode',
    items: [
      {
        type: 'AWARD', place: '1st', title: '1st Prize', issuer: 'Fessior DevCamp 2026 Prometheus', year: '2026',
        issuerLogo: null, image: '/assets/gallery/fessior-devcamp-prometheus.jpg', href: null,
      },
    ],
  },
]

// ─── 5. Partnerships ────────────────────────────────────────────────────────

export const PARTNERS: Partner[] = [
  { name: 'University of Technology Sydney', type: 'Academic', logo: '/assets/partners/uts.png' },
  { name: 'Ho Chi Minh City University of Technology', type: 'Academic', logo: '/assets/partners/hcmut.png' },
  { name: 'Arizona State University', type: 'Academic', logo: '/assets/partners/asu.png' },
  { name: 'RMIT University', type: 'Academic', logo: '/assets/partners/rmit.png' },
  { name: 'Sorbonne Université', type: 'Academic', logo: '/assets/partners/sorbonne.png' },
  { name: 'Université Laval', type: 'Academic', logo: '/assets/partners/laval.png' },
  { name: 'Dow', type: 'Corporate', logo: '/assets/partners/dow.png' },
  { name: 'Leave a Nest', type: 'Corporate', logo: '/assets/partners/leave-a-nest.png' },
  { name: 'TechPlanter', type: 'Accelerator', logo: '/assets/partners/techplanter.png' },
]

export type ImpactStat = { value: number; suffix?: string; label: string }

// TODO(content): confirm the figures and how each one is counted before shipping.
export const IMPACT: ImpactStat[] = [
  { value: 1000000, suffix: '+', label: 'Social media reached' },
  { value: 600, suffix: '+', label: 'Active users across platforms' },
  { value: 5, suffix: '+', label: 'Organizations endorsed' },
]

export const IMPACT_NOTE = 'Results from AquaGuard, our flood rescue platform.'

// ─── 6. Testimonials ────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ms-ni',
    quote:
      'Having experienced severe flooding in Huế, I know how difficult it is to find reliable information and timely help. AquaGuard can help people report their location, request assistance, and stay informed.',
    name: 'Ms. Ni',
    role: 'Flood survivor, Huế, Vietnam',
    avatar: null,
    solution: 'AquaGuard',
  },
  {
    id: 'vo-thanh-hang',
    quote:
      'What makes AquaGuard unique is its community-centered approach. Citizens can report incidents, share real-time information, and connect with rescuers, building more resilient communities.',
    name: 'Dr. Vo Thanh Hang',
    role: 'Lecturer, Faculty of Environment, HCMUT',
    avatar: null,
    solution: 'AquaGuard',
  },
  {
    id: 'dinh-nguyen',
    quote: 'A highly valuable and practical solution that can significantly enhance flood rescue and emergency response, with strong potential well beyond Vietnam.',
    name: 'Prof. Dinh N. Nguyen',
    role: 'Professor Emeritus, Laval University, Canada',
    avatar: null,
    solution: 'AquaGuard',
  },
  {
    id: 'anna-b',
    quote:
      'By bringing citizens, rescuers, and local authorities together on one platform, AquaGuard could significantly strengthen flood emergency coordination in Vietnam.',
    name: 'Anna B.',
    role: 'Water rescue volunteer, WOPR, Warsaw',
    avatar: null,
    solution: 'AquaGuard',
  },
  {
    id: 'thich-chon-nguyen',
    quote: 'A practical solution that can support humanitarian relief efforts and help communities respond more effectively during flood emergencies.',
    name: 'Most Ven. Thich Chon Nguyen',
    role: 'Charity Committee, Van Hanh Zen Monastery',
    avatar: null,
    solution: 'AquaGuard',
  },
]

// ─── 7. Core Team ───────────────────────────────────────────────────────────

export const ADVISORS: Advisor[] = [
  { name: 'Dr. Tobias Cibis', role: 'Strategic Advisor', affiliation: 'Lecturer, School of Computer Science, UTS' },
  { name: 'Prof. Nguyen Ngoc Dinh', role: 'Community Advisor', affiliation: 'Director, Đất Lành Quebec Canada, Laval University' },
  { name: 'Assoc. Prof. Nabin Sharma', role: 'Research Advisor', affiliation: 'Director, AI Intelligence Drone Lab, UTS' },
  { name: 'Dr. Vo Thanh Hang', role: 'Product Advisor', affiliation: 'Faculty of Environment and Natural Resources, HCMUT' },
  { name: 'MSc. Bui Xuan Giang', role: 'System Advisor', affiliation: 'Faculty of Computer Science and Engineering, HCMUT' },
]

// TODO(content): add members here (same shape as TEAM) when they are ready; an empty group shows an 'Updating soon' frame.
export const MEMBERS: TeamMember[] = []

/** Shared rows, so the same degree or prize reads the same on every profile. */
const AI_DEGREE: ProfileRow = { title: 'Bachelor of Artificial Intelligence', org: 'UTS and HCMUT joint programme', note: '2025 – Present' }
const DEANS_LIST: ProfileRow = { title: 'Dean’s List', org: 'University of Technology Sydney', note: '2026' }
const MOMO_PRIZE: ProfileRow = { title: '2nd prize, MoMo Tech Contest', org: 'Innate team', note: '2026' }
const KTC_PRIZE: ProfileRow = { title: '1st prize, KTC Business Hackathon', org: 'Movago team', note: '2026' }
const EPICS_PRIZE: ProfileRow = { title: '1st prize, EPICS 8th Competition', org: 'AquaGuard team', note: '2026' }
const BACH_KHOA_PRIZE: ProfileRow = { title: '2nd prize, Bach Khoa Innovation', org: 'AquaGuard team', note: '2026' }
const OISP_PRIZE: ProfileRow = { title: '1st prize, OISP Presentation Contest', org: 'AquaGuard team', note: '2025' }

// TODO(content): Nguyễn Trường Sơn and Nguyễn Minh Quân (Marketing) still need an education row in `background`.
export const TEAM: TeamMember[] = [
  {
    name: 'Nguyễn Minh Quân',
    slug: 'quan-ceo',
    role: 'Chief Executive Officer',
    shortRole: 'CEO',
    bio: 'Leads Odylytics’ vision and strategy, building partnerships that bring our solutions to the communities that need them.',
    photo: '/assets/team/quan-a.png',
    about:
      'Second-year Artificial Intelligence student at UTS and HCMUT, and Research Assistant at URA Research Group. His research looks at large language models and AI agents. Outside the lab he is an event coordinator, MC and student leader.',
    focus: [
      'Sets the company’s vision, strategy and quarterly priorities',
      'Leads product direction for AquaGuard, Movago and Innate',
      'Builds partnerships, fundraising and press relations',
    ],
    background: [
      { title: 'Co-founder and Chief Executive Officer', org: 'Odylytics', note: '2026 – Present' },
      { title: 'Research Assistant', org: 'URA Research Group, HCMUT', note: '2026 – Present' },
      { title: 'Venture Analyst Intern', org: 'B71 (NUS Enterprise)', note: '2026' },
      AI_DEGREE,
    ],
    highlights: [
      {
        title: 'Leveraging 3D Skeleton Motion for Early Action Anticipation via Spatio-Temporal Causal Modeling',
        org: 'IEEE KSE, accepted for oral presentation',
        note: '2026',
      },
      {
        title: 'Consumer Electronics Physiological Data as a Foundation for Physics-Informed Neural Networks',
        org: 'IEEE ICLT, accepted for oral presentation',
        note: '2026',
      },
      MOMO_PRIZE,
      DEANS_LIST,
    ],
    links: {
      LinkedIn: 'https://www.linkedin.com/in/ngminhquan/',
      GitHub: 'https://github.com/minhquan-maker',
      Portfolio: 'https://quannguyen.odylytics.com/',
      Facebook: 'https://www.facebook.com/mquan2512/',
      Email: 'mailto:MinhQuan.Nguyen-2@student.uts.edu.au',
    },
  },
  {
    name: 'Trần Tuấn Nghĩa',
    slug: 'nghia-cpo',
    role: 'Chief Product Officer',
    shortRole: 'CPO',
    bio: 'Designs accessible, human-centred experiences so every solution stays simple to use, even in a crisis.',
    photo: '/assets/team/nghia.png',
    about:
      'Second-year Artificial Intelligence student at UTS and HCMUT who specialises in computer vision and robotics. He is tech lead on Movago and Innate, and believes innovation happens when careful research meets practical work.',
    focus: [
      'Owns the product roadmap across Odylytics solutions',
      'Runs user research with rescue teams and people with disabilities',
      'Leads interface design and the Odylytics design system',
    ],
    background: [
      { title: 'Co-founder and Chief Product Officer', org: 'Odylytics', note: '2026 – Present' },
      { title: 'Computer Vision Intern', org: 'Individual Systems (IVS)', note: '2026 – Present' },
      { title: 'Research Assistant', org: 'IMACS', note: 'Present' },
      AI_DEGREE,
    ],
    highlights: [
      {
        title: 'Geometry-Informed Reconstruction of Pothole Surfaces via a Depth Function and Monotonic Neural Networks',
        org: 'CTMIA, speaker',
        note: '2026',
      },
      MOMO_PRIZE,
      KTC_PRIZE,
      DEANS_LIST,
    ],
    links: {
      LinkedIn: 'https://www.linkedin.com/in/tuannghia2457/',
      GitHub: 'https://github.com/tuannghia2457',
      Portfolio: 'https://tuannghia.odylytics.com/',
      Facebook: 'https://www.facebook.com/tuannghia2457/',
      Email: 'mailto:tuannghia.tran@student.uts.edu.au',
    },
  },
  {
    name: 'Nguyễn Trường Sơn',
    slug: 'son-cto',
    role: 'Chief Technology Officer',
    shortRole: 'CTO',
    bio: 'Leads our technology and shared AI core, designing the models that turn sensor and community data into timely predictions.',
    photo: '/assets/team/son.png',
    about:
      'Leads engineering at Odylytics and builds across web, iOS and machine learning, with work on AquaGuard, EnableCode and Includio. Research interests are computer vision, robotics and AI-based localisation.',
    focus: [
      'Sets technology strategy and system architecture',
      'Takes AI features from model to production software',
      'Researches visual perception and GNSS-denied drone localisation',
    ],
    background: [{ title: 'Co-founder and Chief Technology Officer', org: 'Odylytics', note: '2026 – Present' }],
    highlights: [EPICS_PRIZE, BACH_KHOA_PRIZE, OISP_PRIZE],
    links: {
      LinkedIn: 'https://www.linkedin.com/in/shynnguyen/',
      GitHub: 'https://github.com/shynnguyen1004',
      Facebook: 'https://www.facebook.com/shyn.nguyen.07',
    },
  },
  {
    name: 'Nguyễn Minh Quân',
    slug: 'quan-marketing',
    role: 'Head of Marketing',
    shortRole: 'Marketing',
    bio: 'Shapes how Odylytics reaches governments, partners and communities, and tells the stories behind our impact.',
    photo: '/assets/team/quan-b.png',
    about:
      'Leads marketing at Odylytics and is part of the core team behind AquaGuard, whose content has reached more than one million people on social media.',
    focus: [
      'Owns the brand, website and social channels',
      'Pitches stories to press and manages the news page',
      'Prepares award entries and partner decks',
    ],
    background: [{ title: 'Co-founder and Head of Marketing', org: 'Odylytics', note: '2026 – Present' }],
    highlights: [MOMO_PRIZE, EPICS_PRIZE, BACH_KHOA_PRIZE, OISP_PRIZE],
    links: {
      LinkedIn: 'https://www.linkedin.com/in/nguy%E1%BB%85n-qu%C3%A2n-25a33540a/',
      GitHub: 'https://github.com/Qu4n66',
      Facebook: 'https://www.facebook.com/Quan.nguyen.06',
    },
  },
  {
    name: 'Trương Nguyễn Bảo Khang',
    slug: 'khang-engineer',
    role: 'Software and DevOps Engineer',
    shortRole: 'Engineer',
    bio: 'Builds backend systems, researches algorithms and manages deployment for AquaGuard.',
    photo: '/assets/team/khang.png',
    about:
      'Second-year Artificial Intelligence student at UTS and HCMUT. He works on AquaGuard, the web and iOS platform that issues flood alerts, shares live SOS locations and coordinates the nearest rescue teams. He enjoys applying new technology to make everyday work more efficient.',
    focus: [
      'Builds the backend for AquaGuard on web and iOS',
      'Researches the algorithms behind flood alerts and rescue dispatch',
      'Manages deployment and infrastructure',
    ],
    background: [{ title: 'Co-founder, Software and DevOps Engineer', org: 'Odylytics', note: '2026 – Present' }, AI_DEGREE],
    highlights: [EPICS_PRIZE, OISP_PRIZE],
    links: {
      LinkedIn: 'https://www.linkedin.com/in/kevintruong0511/',
      GitHub: 'https://github.com/kevintruong0511',
      Portfolio: 'https://portfolio-khang.vercel.app',
      Facebook: 'https://www.facebook.com/khangbido0511',
      Email: 'mailto:NguyenBaoKhang.Truong@student.uts.edu.au',
    },
  },
]

// ─── 8. Contact + Footer ────────────────────────────────────────────────────

export const CONTACT = {
  eyebrow: 'Contact',
  lead: "Let's build what matters.",
  main: 'Together.',
  subcopy: "Partnerships, pilots or press — we'd love to hear from you.",
  // TODO(content): add the office address and phone number.
  address: 'Updating soon',
  phone: '',
  email: 'odylytics@gmail.com',
}

export const SOCIALS: NavItem[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/odylytics' },
  { label: 'Facebook', href: 'https://www.facebook.com/odylytics' },
  { label: 'Instagram', href: 'https://www.instagram.com/odylytics/' },
]

// ─── 9. News / Blog ─────────────────────────────────────────────────────────

export const POST_CATEGORIES: ('All' | PostCategory)[] = ['All', 'Awards', 'Press', 'Milestones', 'Product']

// TODO(content): drafts based on known wins. Add dates, cover photos and article links (`href`), and correct any detail.
export const POSTS: Post[] = [
  {
    id: 'innate-momo-tech-contest',
    title: 'Innate wins 2nd prize at MoMo Tech Contest 2026',
    excerpt:
      'Our wallet security project finished second among 542 student teams. Innate checks how a PIN is typed, not only whether it is correct, to tell the owner from a stranger or a bot.',
    category: 'Awards',
    date: 'December 2026',
    image: '/assets/news/innate-momo-tech-contest.webp',
    href: 'https://innate.odylytics.com',
    cta: 'Try Innate',
    body: [
      {
        text: [
          'Odylytics has won 2nd prize at MoMo Tech Contest 2026, the student technology contest run by the Vietnamese e-wallet MoMo. The prize comes with 30 million VND.',
          '542 student teams entered. Five reached the final on 11 December, held in Ho Chi Minh City during MoMo TechDay, where each team presented its product and answered the judges.',
        ],
      },
      {
        heading: 'What we entered',
        text: [
          'We entered Innate under cybersecurity and anti-fraud. A PIN tells a wallet whether six digits are right, not who typed them. Innate reads the rhythm of the entry, estimates whether it came from a person and from the owner, and recommends the next check when something looks wrong.',
          'The contest team was Nguyễn Minh Quân (CEO), Nguyễn Minh Quân (Marketing) and Trần Tuấn Nghĩa (CPO).',
        ],
      },
      {
        heading: 'From entry to final',
        text: ['We handed in a working product on 3 December, reached the top five on 8 December and pitched on stage three days later. The contest asked for something people could open and use, not only slides.'],
      },
      {
        heading: 'What comes next',
        text: ['Innate is still a prototype, measured on public data. Next we want to test it with consenting volunteers on their own phones, then with a pilot partner. If you run a wallet or a banking app, we would like to talk.'],
      },
    ],
  },
  {
    id: 'innate-launch',
    title: 'Meet Innate: a PIN check that notices who is typing',
    excerpt: 'A correct PIN does not prove that the owner entered it. Innate listens to the rhythm of the entry and tells the wallet when to ask for more.',
    category: 'Product',
    date: 'December 2026',
    image: '/assets/news/innate-home.webp',
    href: 'https://innate.odylytics.com',
    cta: 'Try Innate',
    body: [
      {
        text: [
          'Anyone who watches you enter a PIN can enter it too. So can malware that taps the screen for you. To the wallet, all three look the same: six correct digits. Innate is our newest project, and it looks at the part a PIN leaves out, which is how it was typed.',
        ],
      },
      {
        heading: 'How it works',
        text: [
          'Innate measures how long each key is held, the pause between keys and where the finger lands. From that it answers two questions before money moves. Is this a person or a machine? If it is a person, is it the owner?',
          'The answer is a risk signal with a reason attached. Innate recommends the next check, such as a one-time code or a face scan, and the wallet keeps the final decision. The scoring uses small models and explicit rules, with no language model involved.',
        ],
      },
      {
        heading: 'What we have measured',
        text: [
          'On public data from real people, the rule running today lets the owner through without interruption 89% of the time. A stranger who knows the PIN gets through 27% of the time, compared with 100% when the PIN is the only check. The median time to score an entry is under 4 milliseconds on our machine.',
        ],
      },
      {
        heading: 'What it does not do yet',
        text: [
          'We have not measured Innate on our own users. Our simulated bots included one that already knew the owner’s typing profile, and it still got through most of the time. The native SDK for Android and iOS is not built, and there is no pilot partner yet.',
        ],
      },
      {
        heading: 'Try it',
        text: ['Open Innate on your phone, choose Try it and set a throwaway PIN. Send some demo money, then hand the phone to a friend who knows the PIN and compare the scores.'],
      },
    ],
  },
  {
    id: 'movago-ktc-business-hackathon',
    title: 'Movago wins 1st place at KTC Business Hackathon 2026',
    excerpt:
      'Our AI freight invoice checker took first place at K-College’s hackathon. It matches every charge against shipment records and approved rate cards, and flags errors and duplicates with traceable evidence.',
    category: 'Awards',
    date: 'November 2026',
    image: '/assets/news/movago-ktc-hackathon.jpg',
    href: 'https://movago.odylytics.com',
    cta: 'Try Movago',
  },
  {
    id: 'quantum-scholarship',
    title: 'Our founder receives the Quantum scholarship',
    excerpt: 'The scholarship backs the next stage of Odylytics, from product research to bringing our solutions to more communities.',
    category: 'Milestones',
    featured: true,
    image: '/assets/news/quantum-scholarship.webp',
  },
  {
    id: 'thanh-nien-feature',
    title: 'Odylytics featured in Thanh Niên newspaper',
    excerpt: 'Vietnam’s national daily tells the story of a student team building AI for floods and accessibility.',
    category: 'Press',
    source: 'Thanh Niên',
    image: '/assets/news/mentor-session-2.webp',
    href: 'https://www.vietnam.vn/en/sinh-vien-lam-he-thong-canh-bao-lu-ho-tro-cuu-ho-tren-nen-tang-di-dong',
  },
  {
    id: 'aquaguard-oisp-first-prize',
    title: 'AquaGuard wins 1st prize at the OISP Presentation Contest',
    excerpt: 'Our flood rescue coordination platform took first place in the 2025 presentation round.',
    category: 'Awards',
    date: '2025',
    image: '/assets/gallery/oisp-presentation-contest.jpg',
  },
  {
    id: 'includio-rmit-adc-hackathon',
    title: 'From problem to MVP: Includio at RMIT ADC Hackathon',
    excerpt: 'Our team built Includio, an AI interview-practice platform for autistic candidates, into a working MVP at RMIT ADC Hackathon 2026.',
    category: 'Product',
    date: '2026',
    image: '/assets/news/includio-rmit-hackathon.webp',
  },
  {
    id: 'tech-planter-demo-day',
    title: 'AquaGuard on stage at TECH PLANTER Vietnam 2026 Demo Day',
    excerpt: 'Our team gave a Lightning Talk on AquaGuard at the Demo Day organised by Leave a Nest Group, and met fellow deep-tech startups, researchers and industry experts.',
    category: 'Milestones',
    date: '2026',
    image: '/assets/news/tech-planter-demo-day.webp',
  },
  {
    id: 'aquaguard-epics-first-prize',
    title: 'AquaGuard takes 1st prize at the EPICS 8th Competition',
    excerpt: 'Judges recognised how the system connects victims, rescue teams and coordinators in real time.',
    category: 'Awards',
    image: '/assets/gallery/epics-first-place.jpg',
  },
  {
    id: 'aquaguard-bach-khoa-second-prize',
    title: 'AquaGuard earns 2nd prize at Bach Khoa Innovation',
    excerpt: 'A runner-up finish among innovation projects at Ho Chi Minh City University of Technology.',
    category: 'Awards',
    date: '2026',
    image: '/assets/gallery/bach-khoa-innovation.jpg',
  },
  {
    id: 'enablecode-devcamp-first-prize',
    title: 'EnableCode wins Fessior DevCamp 2026 Prometheus',
    excerpt: 'Our hands-free coding platform for people with upper-limb disabilities won first place.',
    category: 'Awards',
    date: '2026',
    image: '/assets/gallery/fessior-devcamp-prometheus.jpg',
  },
  {
    id: 'team-wins',
    title: 'Our team brings home six prizes in a year',
    excerpt: 'A look back at the competitions, late nights and mentors behind this year’s results.',
    category: 'Milestones',
    image: '/assets/news/mentor-session-3.webp',
  },
]

// ─── 9b. FAQ ────────────────────────────────────────────────────────────────

// TODO(content): confirm each answer with the founders before shipping.
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is Odylytics?',
    a: 'Odylytics is an AI firm that designs, builds and ships digital solutions. We create innovation and drive digital transformation, from flood rescue to inclusive education.',
  },
  {
    q: 'What solutions do you build?',
    a: 'Eight so far: AquaGuard for flood rescue coordination, EnableCode for hands-free coding education, Includio for AI interview practice, Innate for wallet security, Movago for freight invoice checks, and AirGuard, RooMie and HearWork, which are on the way.',
  },
  {
    q: 'What is AquaGuard?',
    a: 'AquaGuard is our flood rescue coordination platform. Victims send SOS requests, rescue teams see them on a live flood map, and coordinators dispatch help from one shared view. It has won first prize at the OISP Presentation Contest and the EPICS 8th Competition, and second prize at Bach Khoa Innovation.',
  },
  {
    q: 'Who is behind Odylytics?',
    a: 'Five student co-founders, supported by advisors and partner universities. You can meet everyone on the Team page.',
  },
  {
    q: 'Who do you work with?',
    a: 'Universities and companies that back innovation, including UTS, HCMUT, ASU, RMIT, Sorbonne Université, Université Laval, Dow, Leave a Nest and TechPlanter.',
  },
  {
    q: 'How can we work together?',
    a: 'Partnerships, pilots and press enquiries are all welcome. Send us a message through the contact form or email odylytics@gmail.com.',
  },
]
