export interface CaseStudyMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface CaseStudyProof {
  title: string;
  image: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  role: string;
  period: string;
  headline: string;
  shortSummary: string;
  tags: string[];
  accentColor: string;
  heroMetric: string;
  heroMetricLabel: string;
  channels: string[];
  keyResults: CaseStudyMetric[];
  challenge: string;
  myRole: string;
  whatIDid: { title: string; detail: string }[];
  outcomes: string[];
  proofs: CaseStudyProof[];
  semrushTable?: {
    metric: string;
    before: string;
    after: string;
    change: string;
  }[];
}

export interface CarouselDeck {
  id: string;
  title: string;
  angle: string;
  slides: string[];
  brand: string;
}

export interface VideoPiece {
  id: string;
  title: string;
  brand: string;
  category: 'Brand & Product Reel' | 'Influencer Campaign';
  note: string;
  roasOrStat?: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export interface SocialPost {
  id: string;
  brand: string;
  title: string;
  category: string;
  whyItWorks: string;
  image: string;
}

export interface SeoArticle {
  keyword: string;
  title: string;
  highlights: string;
  slug: string;
  image: string;
  brand: 'Sriggle' | 'AYAN Insights';
  url: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  location: string;
  period: string;
  bullets: string[];
  highlightStat: string;
}

export const PROFILE = {
  name: 'Mohan Yadav',
  headline: 'I make brands findable and followable.',
  tagline: 'SEO, GEO & Social Media Marketer · 5+ Years Experience',
  status: 'Open to full-time SEO, GEO & digital marketing roles',
  location: 'Faridabad, Delhi NCR, India',
  email: 'Mohanyadav25327@gmail.com',
  phone: '+91 98210 37438',
  linkedin: 'https://www.linkedin.com/in/mohanyadav20/',
  currentPortfolio: 'https://mohan-yadav.netlify.app',
  avatar: '/media/01-profile/mohan-new-cutout.png',
  photo: '/media/01-profile/mohan-new-cutout.png',
  cutout: '/media/01-profile/mohan-new-cutout.png',
  resumePdf: '/media/01-profile/Mohan Yadav Resume.pdf',
  shortBio:
    '5+ years in SEO, GEO and social media marketing, growing brands through organic search, AI search and community. Currently leading SEO at Sriggle, a B2B travel-tech SaaS, where our pages rank #1–2 for core commercial keywords and get cited in Google AI Overviews.',
  aboutHeadline: 'Data brain, creator heart.',
  aboutBody: [
    'I started in social media, growing company pages with nothing but consistency and content people wanted to share. Learning why some posts travel and others do not led me into SEO, and today I work where SEO, GEO and social media meet: search data tells me what people want, social tells me how they want to hear it, and AI search decides who gets quoted.',
    'Outside work I run two blogs of my own (15% average month-over-month growth) and two Instagram pages reaching over 2M organic impressions a week. They are where I test ideas before using them for employers.',
  ],
  heroStats: [
    { value: '7x', label: 'Organic traffic growth', company: 'Rasayanam' },
    { value: '2K → 50K', label: 'LinkedIn followers, organic', company: 'Right Advisors' },
    { value: '0 → 12K', label: 'Instagram followers', company: 'Rasayanam' },
    { value: '5+ yrs', label: 'SEO, GEO & Social Media', company: 'Overall' },
  ],
  strengths: [
    {
      title: 'Data-driven',
      desc: 'Every plan starts from Search Console, GA4 and Semrush data.',
    },
    {
      title: 'Owner mindset',
      desc: 'Used to running channels solo, from idea to executive report.',
    },
    {
      title: 'Clear communicator',
      desc: 'Monthly reports executives can read in two minutes.',
    },
    {
      title: 'Fast learner',
      desc: 'Picked up schema, llms.txt and GEO as AI search emerged.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Kalinga University, Raipur',
      year: 'Completed 2024',
    },
    {
      degree: 'Full Mastery in Digital Marketing Certification',
      school: 'Gaurav Digital Club',
      year: 'Completed 2020',
    },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sriggle',
    company: 'Sriggle',
    industry: 'B2B Travel-Tech SaaS',
    role: 'Digital Marketing Specialist',
    period: 'Jan 2026 – Present',
    headline: 'Ranking a travel-tech SaaS where buyers & AI search',
    shortSummary:
      'Global B2B buyers were searching for "travel agency software" and "DMC software", and Sriggle was not showing up on Google or in AI answers. Built the SEO & GEO engine end to end.',
    tags: ['Technical SEO', 'GEO / AI Search', 'Schema', 'LinkedIn B2B'],
    accentColor: '#3B82F6',
    heroMetric: '#1 + AI',
    heroMetricLabel: 'Google & AI Overview',
    channels: ['SEO', 'AI Search (GEO)', 'Long-form Content', 'LinkedIn & X'],
    keyResults: [
      { value: '0 → Top 5', label: '"travel agency software"', sublabel: 'in 4 months' },
      { value: '#1', label: '"destination management software"', sublabel: '+ AI Overview' },
      { value: '#2', label: '"tour operator software"', sublabel: 'below Capterra' },
      { value: '7K → 12K', label: 'LinkedIn followers', sublabel: '+71% organic' },
    ],
    challenge:
      'Sriggle sells travel software (DMC, tour operator, MICE and booking-engine products) to travel businesses worldwide. Results pages are crowded with established vendors and review sites like Capterra. Core service pages were not built around buyer keywords, product pages were disconnected from supporting content, and Search Console flagged mixed-content HTTPS errors and crawlability gaps.',
    myRole:
      'I own SEO end to end as Sriggle’s Digital Marketing Specialist: strategy, keyword research, writing, on-page changes, schema, technical fixes and reporting, plus LinkedIn and X content.',
    whatIDid: [
      {
        title: 'Keyword, SERP & content-gap research',
        detail:
          'Mapped buyer keywords across niche verticals (DMC software, MICE software, tour booking engines) and studied what ranks for each.',
      },
      {
        title: 'Rewrote core service pages',
        detail:
          'Rebuilt key pages around target keywords, readability and E-E-A-T signals so each page clearly answers one buyer need.',
      },
      {
        title: 'Structured data & AI-crawler readiness',
        detail:
          'Added FAQPage, SoftwareApplication and Organization schema; built and maintained llms.txt, fixing encoding, syntax and content-quality issues.',
      },
      {
        title: 'Technical clean-up & content cluster',
        detail:
          'Resolved mixed-content HTTPS errors and crawlability gaps in Search Console; wrote in-depth buyer guides with FAQs and internal links.',
      },
      {
        title: 'LinkedIn growth & monthly reporting',
        detail:
          'Grew company page from 7K to 12K followers with a structured weekly rhythm (blog → carousel → poll/thread → news → spotlight).',
      },
    ],
    outcomes: [
      '"travel agency software" went from unranked to Top 5 in 4 months.',
      '#1 for "destination management software" and #2 for "tour operator software".',
      'Cited in Google AI Overviews for "destination management software" and "travel technology company in india".',
      'LinkedIn company page grew from 7K to 12K followers during tenure.',
    ],
    proofs: [
      {
        title: '#1 Ranking + Google AI Overview Citation',
        image: '/media/02-sriggle/Google rankings (proof)/destination management software - rank-1 + AI Overview.webp',
        caption: 'Sriggle ranking #1 organically and cited inside Google AI Overview for "destination management software".',
      },
      {
        title: '#2 Ranking for Tour Operator Software',
        image: '/media/02-sriggle/Google rankings (proof)/tour operator software - rank-2.webp',
        caption: 'Ranking #2 directly below Capterra for high-intent commercial query "tour operator software".',
      },
      {
        title: 'AI Overview Citation — Travel Tech India',
        image: '/media/02-sriggle/Google rankings (proof)/travel technology company in india - AI Overview.webp',
        caption: 'Brand citation in Google AI Overview for "travel technology company in india".',
      },
    ],
  },
  {
    id: 'rasayanam',
    company: 'Rasayanam Ayurveda',
    industry: 'Ayurveda & Wellness D2C',
    role: 'Social Media Manager (SEO + Social)',
    period: 'Sept 2022 – Jan 2024',
    headline: '7x organic traffic & a 12K community, built mostly solo',
    shortSummary:
      'As an early marketer at an Ayurveda D2C brand, I handled e-commerce SEO, Instagram, creatives, email, and influencer campaigns, growing search traffic 7x and social from 0 to 12K.',
    tags: ['E-commerce SEO', 'Instagram Growth', 'Influencer ROAS', 'Email'],
    accentColor: '#10B981',
    heroMetric: '7x',
    heroMetricLabel: 'Organic Traffic YoY',
    channels: ['SEO', 'Instagram', 'Influencers', 'Email Marketing'],
    keyResults: [
      { value: '7x', label: 'Organic traffic', sublabel: '2,436 → 17,093/mo' },
      { value: '2x', label: 'Ranking keywords', sublabel: '4,032 → 8,137' },
      { value: '0 → 12K', label: 'Instagram followers', sublabel: '30K+ today' },
      { value: '2.5x', label: 'Influencer ROAS', sublabel: '+18% retention' },
    ],
    challenge:
      'Rasayanam is an Ayurveda and wellness brand (shilajit, ajwa dates, plant-based supplements). When I joined, it was a small team with little organic search visibility and no real social presence. Customers needed to find it on Google and trust it on Instagram without a big ad budget.',
    myRole:
      'As Social Media Manager I handled almost everything marketing touched, often solo: SEO for rasayanam.in, Instagram, creatives, influencer campaigns, monthly content calendar, email campaigns and GA4 reporting.',
    whatIDid: [
      {
        title: 'Content for real buyer questions',
        detail:
          'Built SEO articles around actual search queries like "best time to take shilajit", "shilajit in winter", and "ajwa dates benefits for heart".',
      },
      {
        title: 'Keyword expansion & authority link building',
        detail:
          'Doubled ranking keywords (4,032 → 8,137), nearly doubled Top-3 keywords (+95%), and grew referring domains 2.2x.',
      },
      {
        title: 'Instagram 0 → 12K & trust-first creatives',
        detail:
          'Planned, designed and posted reels and benefit-led carousels featuring FSSAI & AYUSH trust badges.',
      },
      {
        title: 'End-to-end influencer & email engine',
        detail:
          'Sourced creators, negotiated deals, briefed content and tracked discount codes (2.5x ROAS) alongside email flows (+18% retention).',
      },
    ],
    outcomes: [
      'Organic traffic grew 7x in a year (2,436 → 17,093 monthly visits).',
      'Instagram scaled from 0 to 12K followers (30K+ today).',
      'Influencer campaigns delivered an average 2.5x ROAS.',
      'Customer retention lifted by +18% through calendar + email pairing.',
    ],
    semrushTable: [
      { metric: 'Organic traffic / month', before: '2,436', after: '17,093', change: '7x' },
      { metric: 'Ranking keywords', before: '4,032', after: '8,137', change: '2x' },
      { metric: 'Top-3 keywords', before: '41', after: '80', change: '+95%' },
      { metric: 'Backlinks', before: '3,286', after: '18,881', change: '5.7x' },
      { metric: 'Referring domains', before: '807', after: '1,738', change: '2.2x' },
      { metric: 'Authority Score', before: '25', after: '31', change: '+6' },
    ],
    proofs: [
      {
        title: 'Semrush — Organic Traffic Before vs After (7x)',
        image: '/media/03-rasayanam/SEO results (proof)/Semrush - organic traffic before vs after.webp',
        caption: 'Semrush organic traffic growth from 2,436/mo to 17,093/mo between Jul 2023 and Jul 2024.',
      },
      {
        title: 'Semrush — Ranking Keywords Before vs After (2x)',
        image: '/media/03-rasayanam/SEO results (proof)/Semrush - ranking keywords before vs after.webp',
        caption: 'Total ranking keywords doubled from 4,032 to 8,137 with Top-3 positions up +95%.',
      },
      {
        title: 'Semrush — Backlinks & Authority Score',
        image: '/media/03-rasayanam/SEO results (proof)/Semrush - backlinks before vs after.webp',
        caption: 'Backlinks scaled 5.7x (3,286 → 18,881) and referring domains 2.2x.',
      },
      {
        title: 'Google Rankings Collage',
        image: '/media/03-rasayanam/SEO results (proof)/Google rankings collage.webp',
        caption: 'Top Google rankings across core Ayurveda & supplement product queries.',
      },
    ],
  },
  {
    id: 'ayan-insights',
    company: 'AYAN Insights',
    industry: 'Salesforce Agency · Ayan Softwares',
    role: 'Marketing Strategist',
    period: 'Feb 2024 – Dec 2025',
    headline: 'Scaling a Salesforce blog from 0 to 20 DA in year one',
    shortSummary:
      'Grew AYAN Insights from a brand-new domain into a community-written Salesforce learning hub by recruiting Salesforce MVPs as guest authors and building an SEO-led editorial engine.',
    tags: ['Community SEO', 'Outreach', 'WordPress', 'B2B Agency'],
    accentColor: '#8B5CF6',
    heroMetric: '0 → 20 DA',
    heroMetricLabel: 'First-Year Authority',
    channels: ['SEO', 'Content', 'MVP Outreach', 'LinkedIn & Instagram'],
    keyResults: [
      { value: '0 → 20', label: 'Domain Authority', sublabel: 'in first year' },
      { value: '5 → 154', label: 'Referring domains', sublabel: '30x Semrush growth' },
      { value: '0 → 500', label: 'Monthly readers Y1', sublabel: '1,800+ today' },
      { value: '+28%', label: 'Client organic YoY', sublabel: '+35% keyword reach' },
    ],
    challenge:
      'AYAN Insights launched as a brand-new Salesforce blog with zero authority, zero readers and zero backlinks in a niche dominated by established community sites. A small team could not out-publish giant blogs alone—it needed credible Salesforce voices.',
    myRole:
      'As Marketing Strategist at Ayan Softwares, I owned the growth of AYAN Insights alongside on-page/off-page SEO, keyword research and fast WordPress builds for agency clients.',
    whatIDid: [
      {
        title: 'Guest-post outreach to Salesforce MVPs',
        detail:
          'Recruited Salesforce MVPs, architects and consultants (RafterOne, 360 Degree Cloud, CRMJetty, Girikon) to write for the hub.',
      },
      {
        title: '"Author of the Month" community programme',
        detail:
          'Launched a monthly spotlight recognizing top contributors, motivating repeat writing and organic shares across their networks.',
      },
      {
        title: 'SEO-led Salesforce topics',
        detail:
          'Focused editorial calendar on high-intent Salesforce topics (Agentforce, Flows, admin/dev guides, release notes) with strict on-page SEO.',
      },
      {
        title: 'Agency client SEO & WordPress builds',
        detail:
          'Engineered SEO frameworks across client portfolios (+28% YoY traffic, +35% ranking keywords) and built fast SEO-ready WordPress sites.',
      },
    ],
    outcomes: [
      'Domain Authority grew from 0 to 20 in year one; Semrush Authority Score 0 → 16.',
      'Referring domains expanded from 5 to 154 (2,300+ today).',
      'Built a lasting community: 200+ guest contributions and 2,000+ community members today.',
      'Client portfolio achieved +28% average organic traffic YoY.',
    ],
    proofs: [
      {
        title: 'AYAN Insights Homepage',
        image: '/media/04-ayan/AYAN Insights blog (proof)/AYAN Insights homepage.webp',
        caption: 'AYAN Insights Salesforce learning hub built as an SEO-first editorial platform.',
      },
      {
        title: 'AYAN Insights Top Contributors',
        image: '/media/04-ayan/AYAN Insights blog (proof)/AYAN Insights top contributors.webp',
        caption: 'Community contributor ecosystem featuring Salesforce MVPs and architects.',
      },
    ],
  },
  {
    id: 'right-advisors',
    company: 'Right Advisors',
    industry: 'HR & Recruitment · ABS Business Services',
    role: 'Digital Marketing Specialist',
    period: 'Dec 2020 – Aug 2022',
    headline: 'LinkedIn from 2K to 50K followers with ₹0 ad spend',
    shortSummary:
      'In my first marketing role, I grew a recruitment firm’s LinkedIn page 25x organically through consistent employer-brand content, doubled Instagram engagement by +120%, and sped up WordPress.',
    tags: ['Organic LinkedIn', '₹0 Ad Spend', 'Short-form Video', 'WordPress'],
    accentColor: '#F59E0B',
    heroMetric: '25x',
    heroMetricLabel: 'Organic LinkedIn Growth',
    channels: ['LinkedIn', 'Instagram', 'WordPress'],
    keyResults: [
      { value: '2K → 50K', label: 'LinkedIn followers', sublabel: '200K+ today' },
      { value: '₹0', label: 'Ad budget spent', sublabel: '100% organic' },
      { value: '+120%', label: 'Instagram engagement', sublabel: 'in 6 months' },
      { value: '+22%', label: 'Mobile page speed', sublabel: 'WordPress optimization' },
    ],
    challenge:
      'Right Advisors is a recruitment and HR services firm (part of ABS Business Services). LinkedIn is where its candidates and clients spend time, yet the page had only ~2,000 followers and zero paid social budget.',
    myRole:
      'As Digital Marketing Specialist, I ran the brand’s day-to-day social channels (LinkedIn, Instagram) and managed and optimized the company’s WordPress web infrastructure.',
    whatIDid: [
      {
        title: 'Consistent, share-worthy LinkedIn content',
        detail:
          'Posted regular job openings, hiring insights and employer-brand stories people naturally shared with their networks.',
      },
      {
        title: 'Short-form video shift on Instagram',
        detail:
          'Pivoted Instagram to short-form reels and audience-first community engagement (+120% engagement in 6 months).',
      },
      {
        title: 'WordPress speed & mobile optimization',
        detail:
          'Optimized core WordPress infrastructure, lifting average mobile page-speed scores by +22%.',
      },
    ],
    outcomes: [
      'LinkedIn followers scaled 25x from 2K to 50K completely organically (now 200K+).',
      'Instagram organic engagement accelerated by +120% within 6 months.',
      'Mobile page-speed score improved by +22% on the core WordPress site.',
    ],
    proofs: [],
  },
];

export const CAROUSEL_DECKS: CarouselDeck[] = [
  {
    id: 'erp',
    title: 'Most "travel software" isn’t an ERP',
    angle: 'Buyer checklist: 7 questions with red and green flags, ending in a scorecard',
    brand: 'Sriggle',
    slides: Array.from({ length: 9 }, (_, i) =>
      `/media/02-sriggle/LinkedIn carousels/1 - Most travel software isn't an ERP/Slide 0${i + 1}.webp`
    ),
  },
  {
    id: 'mistakes',
    title: '5 Mistakes Killing Travel Businesses in 2026',
    angle: 'Pain-point hook → product-led answers',
    brand: 'Sriggle',
    slides: Array.from({ length: 7 }, (_, i) =>
      `/media/02-sriggle/LinkedIn carousels/2 - 5 Mistakes Killing Travel Businesses in 2026/Slide 0${i + 1}.webp`
    ),
  },
  {
    id: 'dmc-margin',
    title: '5 Reasons DMCs Lose Margin on Every Group Booking',
    angle: 'Speaks directly to the DMC audience’s money problem',
    brand: 'Sriggle',
    slides: Array.from({ length: 7 }, (_, i) =>
      `/media/02-sriggle/LinkedIn carousels/3 - 5 Reasons DMCs Lose Margin on Every Group Booking/Slide 0${i + 1}.webp`
    ),
  },
  {
    id: 'shifts',
    title: 'Shifts Reshaping B2B Travel Distribution in 2026',
    angle: 'Thought-leadership piece on industry trends',
    brand: 'Sriggle',
    slides: Array.from({ length: 8 }, (_, i) =>
      `/media/02-sriggle/LinkedIn carousels/4 - Shifts Reshaping B2B Travel Distribution in 2026/Slide 0${i + 1}.webp`
    ),
  },
];

export const VIDEO_PIECES: VideoPiece[] = [
  {
    id: 'sriggle-11',
    title: '11 Years of Sriggle',
    brand: 'Sriggle',
    category: 'Brand & Product Reel',
    note: 'Brand milestone reel for LinkedIn & Instagram: builds trust with B2B travel buyers.',
    videoUrl: '/media/02-sriggle/Videos/11 years of Sriggle reel.mp4',
    thumbnailUrl: '/media/02-sriggle/Videos/Thumbnails/11 years of Sriggle reel.jpg',
  },
  {
    id: 'assistzen',
    title: 'AssistZen Product Ad',
    brand: 'Sriggle',
    category: 'Brand & Product Reel',
    note: 'Vertical product ad built for feeds: hook first, product benefit, then CTA.',
    videoUrl: '/media/02-sriggle/Videos/AssistZen product ad.mp4',
    thumbnailUrl: '/media/02-sriggle/Videos/Thumbnails/AssistZen product ad.jpg',
  },
  {
    id: 'nilors',
    title: 'Nilors Product Ad',
    brand: 'Sriggle',
    category: 'Brand & Product Reel',
    note: 'Short-form product explainer: one problem, one feature, one call to action.',
    videoUrl: '/media/02-sriggle/Videos/Nilors product ad.mp4',
    thumbnailUrl: '/media/02-sriggle/Videos/Thumbnails/Nilors product ad.jpg',
  },
  {
    id: 'anirudh',
    title: 'Anirudh Sharma · KSM66 Ashwagandha',
    brand: 'Rasayanam',
    category: 'Influencer Campaign',
    roasOrStat: '2.5x Avg ROAS',
    note: 'Gym creator. Trend-format hook + product benefits, tracked with personal discount code.',
    videoUrl: '/media/03-rasayanam/Videos/Influencer - Anirudh Sharma - KSM66 Ashwagandha.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Influencer - Anirudh Sharma.jpg',
  },
  {
    id: 'nidhi',
    title: 'Nidhi Agrawal · Biotin + Collagen',
    brand: 'Rasayanam',
    category: 'Influencer Campaign',
    roasOrStat: '3.4K Likes',
    note: 'Beauty & fitness creator. Hair and skin benefits for women’s audience, tracked via code.',
    videoUrl: '/media/03-rasayanam/Videos/Influencer - Nidhi Agrawal - Biotin + Collagen.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Influencer - Nidhi Agrawal.jpg',
  },
  {
    id: 'anas',
    title: 'Anas Pathan · Testoboost',
    brand: 'Rasayanam',
    category: 'Influencer Campaign',
    roasOrStat: '3.3K Likes',
    note: 'Fitness creator. Workout-led demo linking straight to the product page.',
    videoUrl: '/media/03-rasayanam/Videos/Influencer - Anas Pathan - Testoboost.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Influencer - Anas Pathan.jpg',
  },
  {
    id: 'abhinav',
    title: 'Dr. B.A Abhinav · Omega-3',
    brand: 'Rasayanam',
    category: 'Influencer Campaign',
    roasOrStat: 'Expert Launch',
    note: 'Doctor & fitness creator. Expert credibility for a product launch with trackable code.',
    videoUrl: '/media/03-rasayanam/Videos/Influencer - Dr. B.A Abhinav - Omega-3.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Influencer - Dr. B.A Abhinav.jpg',
  },
  {
    id: 'saffron',
    title: 'Customer Testimonial · Kashmiri Saffron',
    brand: 'Rasayanam',
    category: 'Influencer Campaign',
    roasOrStat: 'Social Proof',
    note: 'Real customer video review posted on brand account as high-trust social proof.',
    videoUrl: '/media/03-rasayanam/Videos/Customer testimonial - Kashmiri Saffron.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Customer testimonial - Kashmiri Saffron.jpg',
  },
  {
    id: 'product-shoots',
    title: 'Rasayanam Product Shoots Reel',
    brand: 'Rasayanam',
    category: 'Brand & Product Reel',
    note: 'Product reel for Instagram and the online store, showing the range up close.',
    videoUrl: '/media/03-rasayanam/Videos/Product shoots reel.mp4',
    thumbnailUrl: '/media/03-rasayanam/Videos/Thumbnails/Product shoots reel.jpg',
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'sriggle-news',
    brand: 'Sriggle',
    title: 'Newsjacking · Travel Tech',
    category: 'Newsjacking',
    whyItWorks: 'Turns breaking industry news into a branded post while it is still trending.',
    image: '/media/02-sriggle/Social posts/Newsjacking - travel tech news.webp',
  },
  {
    id: 'sriggle-dussehra',
    brand: 'Sriggle',
    title: 'Festival Post · Dussehra',
    category: 'Moment Marketing',
    whyItWorks: 'Moment marketing that keeps a B2B SaaS brand human and relatable.',
    image: '/media/02-sriggle/Social posts/Festival post - Dussehra.webp',
  },
  {
    id: 'sriggle-gandhi',
    brand: 'Sriggle',
    title: 'Moment Marketing · Gandhi Jayanti',
    category: 'Moment Marketing',
    whyItWorks: 'Clean, on-brand layout for a national day.',
    image: '/media/02-sriggle/Social posts/Moment marketing - Gandhi Jayanti.webp',
  },
  {
    id: 'rasayanam-biotin',
    brand: 'Rasayanam',
    title: 'Product Benefits · Biotin + Collagen',
    category: 'D2C Creative',
    whyItWorks: 'Benefit-led creative for shoppers comparing supplements.',
    image: '/media/03-rasayanam/Social posts/Product benefits - Biotin + Collagen.webp',
  },
  {
    id: 'rasayanam-trust',
    brand: 'Rasayanam',
    title: 'Trust Signals · Energy & Nerves',
    category: 'Trust & Badges',
    whyItWorks: 'Pairs benefits with certifications (FSSAI, AYUSH) to reduce purchase doubt.',
    image: '/media/03-rasayanam/Social posts/Trust signals - Energy & nerves.webp',
  },
  {
    id: 'rasayanam-b12',
    brand: 'Rasayanam',
    title: 'Education · Vitamin B12',
    category: 'Educational',
    whyItWorks: 'Icon-led explainer designed for saves and shares.',
    image: '/media/03-rasayanam/Social posts/Education - Vitamin B12.webp',
  },
  {
    id: 'rasayanam-ingredients',
    brand: 'Rasayanam',
    title: 'Ingredients · Plant-based B12',
    category: 'Clean Label',
    whyItWorks: 'Shows what is inside to build trust with clean-label buyers.',
    image: '/media/03-rasayanam/Social posts/Ingredients - Plant-based B12.webp',
  },
  {
    id: 'ayan-bofc',
    brand: 'AYAN Softwares',
    title: 'Product Launch · BOFC',
    category: 'SaaS Launch',
    whyItWorks: 'Feature-led launch post for the agency’s own Salesforce tool.',
    image: '/media/04-ayan/Social posts/Product launch - BOFC.webp',
  },
  {
    id: 'ayan-dreamforce',
    brand: 'AYAN Softwares',
    title: 'Event Coverage · Dreamforce 2024',
    category: 'Event Recap',
    whyItWorks: 'Same-week recap that kept the page part of the Salesforce conversation.',
    image: '/media/04-ayan/Social posts/Event coverage - Dreamforce 2024.webp',
  },
  {
    id: 'ayan-hiring',
    brand: 'AYAN Softwares',
    title: 'Employer Branding · Hiring',
    category: 'Employer Brand',
    whyItWorks: 'Best-performing format on the page; drew 66 organic reactions.',
    image: '/media/04-ayan/Social posts/Employer branding - Hiring.webp',
  },
  {
    id: 'ayan-write',
    brand: 'AYAN Softwares',
    title: 'Community · Write for Us',
    category: 'Community',
    whyItWorks: 'Guest-post call that fed AYAN Insights’ contributor and link-building pipeline.',
    image: '/media/04-ayan/Social posts/Community - Write for us.webp',
  },
];

export const SEO_ARTICLES: SeoArticle[] = [
  {
    keyword: 'DMC software',
    title: 'DMC Software: The Complete Guide to Running a Smarter Destination Management Company',
    highlights: '~3,000 words · 9-question FAQ · 8+ internal links',
    slug: 'sriggle.com/blogs/dmc-software-explained',
    image: '/media/blogs/sriggle-blog-1.png',
    brand: 'Sriggle',
    url: 'https://www.sriggle.com/blogs/dmc-software-explained',
  },
  {
    keyword: 'travel booking software',
    title: 'Travel Booking Software: The Complete 2026 Guide to Features, Types & Choosing a Platform',
    highlights: '~4,000 words · question-led H2s · comparison table',
    slug: 'sriggle.com/blogs/travel-booking-software-guide',
    image: '/media/blogs/sriggle-blog-2.jpg',
    brand: 'Sriggle',
    url: 'https://www.sriggle.com/blogs/travel-booking-software-guide',
  },
  {
    keyword: 'cloud-based travel agency software',
    title: 'Cloud-Based Travel Agency Software: A 2026 Buyer’s Guide',
    highlights: '~2,200 words · 5-question FAQ · cloud vs. on-premise table',
    slug: 'sriggle.com/blogs/cloud-based-travel-agency-software',
    image: '/media/blogs/sriggle-blog-4.png',
    brand: 'Sriggle',
    url: 'https://www.sriggle.com/blogs/cloud-based-travel-agency-software',
  },
  {
    keyword: 'travel ERP software',
    title: 'Travel ERP Software: What It Actually Means (And How to Evaluate One)',
    highlights: '6-point checklist · 6-question FAQ · 8 internal links',
    slug: 'sriggle.com/blogs/travel-erp-software',
    image: '/media/blogs/sriggle-blog-3.png',
    brand: 'Sriggle',
    url: 'https://www.sriggle.com/blogs/travel-erp-software',
  },
  {
    keyword: 'Salesforce Flows',
    title: 'Record-Triggered Orchestration in Salesforce: Step-by-Step Guide (Mohit Bansal)',
    highlights: 'MVP Guest Blog · 0 → 20 DA Outreach Engine',
    slug: 'ayaninsights.com/record-triggered-orchestration',
    image: '/media/blogs/ayan-blog-3.png',
    brand: 'AYAN Insights',
    url: 'https://ayaninsights.com/author/mohit-bansal/',
  },
  {
    keyword: 'Dreamforce 2025',
    title: 'Dreamforce 2025 & Agentforce Ecosystem Breakdown (Mohit Bansal)',
    highlights: 'Salesforce Community Hub · 200+ Guest Contributions',
    slug: 'ayaninsights.com/dreamforce-2025',
    image: '/media/blogs/ayan-blog-4.jpg',
    brand: 'AYAN Insights',
    url: 'https://ayaninsights.com/author/mohit-bansal/',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Digital Marketing Specialist',
    company: 'Sriggle',
    type: 'B2B Travel Technology SaaS',
    location: 'Faridabad',
    period: 'Jan 2026 – Present',
    highlightStat: '#1 + AI Overview',
    bullets: [
      'Own end-to-end SEO & GEO (technical, on-page, off-page, AI search) for a global B2B travel SaaS.',
      'Ranked "travel agency software" 0 → Top 5 in 4 months; #1 for "destination management software", #2 for "tour operator software".',
      'Implemented FAQPage, SoftwareApplication & Organization schema, llms.txt for AI crawlers, and fixed HTTPS/crawl gaps.',
      'Grew LinkedIn page 7K → 12K followers with weekly carousels, polls, newsjacking & long-form SEO blogs.',
    ],
  },
  {
    role: 'Marketing Strategist',
    company: 'Ayan Softwares',
    type: 'Digital & Salesforce Agency',
    location: 'Delhi NCR',
    period: 'Feb 2024 – Dec 2025',
    highlightStat: '+28% YoY Traffic',
    bullets: [
      'Ran technical, on-page & off-page SEO across client portfolios (+28% avg organic traffic YoY, +35% ranking keywords).',
      'Grew AYAN Insights (Salesforce blog) from 0 to 20 DA and 5 → 154 referring domains via MVP guest outreach.',
      'Built fast, mobile-first, SEO-ready WordPress websites and executive ROI reports.',
    ],
  },
  {
    role: 'Social Media Manager',
    company: 'Rasayanam Ayurveda',
    type: 'Ayurveda & Wellness D2C',
    location: 'New Delhi',
    period: 'Sept 2022 – Jan 2024',
    highlightStat: '7x Organic Traffic',
    bullets: [
      'Scaled Instagram from 0 → 12K followers and grew organic search traffic 7x (2,436 → 17,093/mo) largely solo.',
      'Ran end-to-end influencer & UGC campaigns (sourcing, negotiation, briefs, discount tracking) at 2.5x avg ROAS.',
      'Paired content calendar with email marketing to lift customer retention by +18%.',
    ],
  },
  {
    role: 'Digital Marketing Specialist',
    company: 'ABS Business Services (Right Advisors)',
    type: 'HR & Recruitment Services',
    location: 'Delhi NCR',
    period: 'Dec 2020 – Aug 2022',
    highlightStat: '2K → 50K LinkedIn',
    bullets: [
      'Grew Right Advisors LinkedIn page 25x organically (2K → 50K followers, ₹0 ad spend).',
      'Accelerated Instagram organic engagement by +120% in 6 months via short-form reels.',
      'Optimized core WordPress web infrastructure, improving mobile page-speed scores by +22%.',
    ],
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  iconName: 'search' | 'sparkles' | 'megaphone' | 'barChart';
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'seo',
    title: 'SEO & Technical',
    subtitle: 'Rankings & Architecture',
    gradient: 'from-blue-500 to-indigo-600',
    iconName: 'search',
    items: [
      'Technical SEO Audits',
      'Keyword & Intent Research',
      'On-Page & Content Clusters',
      'Schema / Structured Data',
      'Core Web Vitals & Speed',
      'Link Building & E-E-A-T',
    ],
  },
  {
    id: 'geo',
    title: 'GEO & AI Search',
    subtitle: 'LLM & Answer Engines',
    gradient: 'from-violet-500 to-fuchsia-600',
    iconName: 'sparkles',
    items: [
      'Generative Engine Opt. (GEO)',
      'Answer Engine Opt. (AEO)',
      'Google AI Overviews',
      'ChatGPT & Perplexity Citations',
      'llms.txt Implementation',
      'Entity & FAQ Optimization',
    ],
  },
  {
    id: 'social',
    title: 'Social & Content',
    subtitle: 'Community & Creators',
    gradient: 'from-rose-500 to-orange-500',
    iconName: 'megaphone',
    items: [
      'LinkedIn B2B Growth',
      'Instagram Reels & Growth',
      'LinkedIn Carousels',
      'Influencer ROAS Campaigns',
      'Newsjacking & Calendars',
      'Email Retention Flows',
    ],
  },
  {
    id: 'tools',
    title: 'Analytics & Stack',
    subtitle: 'Data & Execution',
    gradient: 'from-emerald-500 to-teal-600',
    iconName: 'barChart',
    items: [
      'Google Search Console',
      'Google Analytics (GA4)',
      'Semrush & Screaming Frog',
      'WordPress & Technical Fixes',
      'Google AI Studio',
      'Canva & Meta Suite',
    ],
  },
];
