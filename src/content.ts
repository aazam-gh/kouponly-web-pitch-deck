export type NavigationItem =
  | { label: string; target: `slide-${number}`; href?: never }
  | { label: string; href: `/${string}`; target?: never }

export type DetailItem = {
  title: string
  lines: string[]
}

export type Founder = {
  id: 'neil' | 'aazam'
  name: string
  fullName: string
  role: string
  focus: string
  image: 'neil' | 'aazam'
  email: string
  phone: string
  linkedin: string
  achievements: string[]
}

export const navigation: NavigationItem[] = [
  { label: 'Benefits', target: 'slide-2' },
  { label: 'How it works', target: 'slide-3' },
  { label: 'For students', target: 'slide-4' },
  { label: 'For brands', href: '/brands' },
  { label: 'Join the waitlist', href: '/waitlist' },
]

export const problemStatements = [
  'Students have FOMO.',
  'Brands lack a unified student platform.',
  'No platform connects the two.',
]

export const marketStats = [
  {
    value: '800M+',
    label: 'Young consumers',
    note: 'A vast audience choosing experiences every day.',
  },
  {
    value: '65%',
    label: 'Under 35',
    note: 'Mobile-first consumers shaping what comes next.',
  },
  {
    value: 'Weekly',
    label: 'Every week',
    note: 'Discovery, decisions, and spending happen repeatedly.',
  },
]

export const verificationSteps = [
  {
    title: 'Verify instantly',
    timing: 'In seconds',
    copy: 'Use a student email or eligible certificate to unlock access.',
  },
  {
    title: 'Review securely',
    timing: 'Within 24 hours',
    copy: 'Upload a student ID or supporting document for a secure review.',
  },
]

export const businessModel: DetailItem[] = [
  {
    title: 'Subscription',
    lines: [
      'Memberships for students and general users.',
      'Designed so savings meaningfully exceed the subscription cost.',
    ],
  },
  {
    title: 'Strategic partnerships',
    lines: ['Telecom bundles.', 'Banking partnerships.'],
  },
  {
    title: 'Growth and visibility',
    lines: ['Paid featured placements.', 'Targeted campaigns and push notifications.'],
  },
  {
    title: 'Brand services',
    lines: [
      'Gen Z-focused campaigns.',
      'Content, influencer marketing, and digital promotion.',
    ],
  },
]

export const launchStrategy: DetailItem[] = [
  {
    title: 'Pre-launch waitlist',
    lines: ['Build early demand with trial memberships and priority access.'],
  },
  {
    title: 'Exclusive launch offer',
    lines: ['Trigger immediate downloads and first visits.'],
  },
  {
    title: 'Referral-led growth',
    lines: ['Let users unlock free access by inviting others.'],
  },
  {
    title: 'Digital distribution',
    lines: ['Use social media and creator-led campaigns to reach Gen Z.'],
  },
]

export const expansionStrategy: DetailItem[] = [
  {
    title: 'Build and validate',
    lines: ['Launch across Kerala.', 'Establish product-market fit and repeat usage.'],
  },
  {
    title: 'Expand to metros',
    lines: [
      'Launch in major metropolitan cities across India.',
      'Scale partnerships and brand visibility.',
    ],
  },
  {
    title: 'Scale nationwide',
    lines: ['Expand into Tier 2 cities and key tourist destinations.'],
  },
  {
    title: 'Own the decision moment',
    lines: [
      'Become the default app for going out.',
      'Make Kouponly the first check before any experience.',
    ],
  },
]

export const founders: Founder[] = [
  {
    id: 'neil',
    name: 'Neil Pillard',
    fullName: 'Neil Jose Pillard',
    role: 'Co-founder, Growth',
    focus: 'Scaling, growth, and business development',
    image: 'neil',
    email: 'neil.j.pillard@gmail.com',
    phone: '+974 3363 7582',
    linkedin: 'https://www.linkedin.com/in/neilpillard',
    achievements: [
      'Took ClassMate from prototype to full-scale launch, leading its commercial launch and growth across Qatar.',
      'Grew from 0 to 100K+ users in 12 months by building adoption from the ground up across Qatar’s student community.',
      'Secured 350+ brand partnerships across F&B, retail, entertainment, lifestyle, and other student-focused categories.',
      'Generated QAR 10M+ in GMV within a year, turning the platform into a meaningful student ecosystem.',
      'Built and led a 20+ member team while developing strong university relationships through campus talks and events.',
    ],
  },
  {
    id: 'aazam',
    name: 'Aazam Thakur',
    fullName: 'Aazam Thakur',
    role: 'Co-founder, Technology',
    focus: 'Data, AI, and full-stack engineering',
    image: 'aazam',
    email: 'aazamthakur@gmail.com',
    phone: '+974 7045 0340',
    linkedin: 'https://www.linkedin.com/in/aazam-ln',
    achievements: [
      'Data & AI Solutions Lead at realX, leading technical, data, and AI strategy for a platform serving 10,000+ registered users, nearly 100 brands, and approximately QAR 1M in GMV.',
      'Built data governance, privacy controls, Firebase to BigQuery pipelines, and an AI recommendation system while mentoring a 4-person product and engineering team.',
      'AI Research Engineer with Google Summer of Code and openSUSE, building a RAG-based RPM build-failure analysis system with approximately 97% error detection accuracy.',
      'Data Integration Consultant at Airbyte, developing 20+ production connectors and delivering connector, ETL, and enterprise data integration solutions.',
      'Independent data and technology consultant, advising 9+ clients on software architecture, data systems, cost optimization, and delivery planning.',
    ],
  },
]

export const investmentAllocations = [
  { label: 'Product and technology', value: 20 },
  { label: 'People and talent', value: 25 },
  { label: 'Partners and supply', value: 10 },
  { label: 'Operations and compliance', value: 5 },
]

export const projectionYears = [
  { year: 1, revenueCr: 0, outlook: 'Early launch / market entry' },
  { year: 2, revenueCr: 80, outlook: 'Initial traction' },
  { year: 3, revenueCr: 330, outlook: 'Significant growth' },
  { year: 4, revenueCr: 830, outlook: 'Accelerated expansion' },
  { year: 5, revenueCr: 1650, outlook: 'Large-scale market penetration' },
]
