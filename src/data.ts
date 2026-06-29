import { Service, CaseStudy, Step, Testimonial, PortfolioItem, PricingPlan, FAQItem } from './types';

export const servicesData: Service[] = [
  {
    id: 'smm',
    title: 'Social Media Management',
    description: 'End-to-end management of your brand’s digital footprint across channels, driving real organic connections and engagement.',
    details: [
      'Daily content curation and scheduling',
      'Community engagement & management',
      'Platform-specific format optimization',
      'Monthly analytics and insight reporting'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'reels',
    title: 'Reels & Short-Form Content',
    description: 'High-retention vertical videos optimized for TikTok, Instagram Reels, and YouTube Shorts that convert scrolling into action.',
    details: [
      'Viral hook design and copywriting',
      'High-end video production & editing',
      'Trending audio & transition integration',
      'Dynamic typography and subtitles'
    ],
    iconName: 'Play'
  },
  {
    id: 'performance',
    title: 'Performance Marketing',
    description: 'Data-driven paid advertising campaigns designed for positive ROI, customer acquisition, and rapid revenue scaling.',
    details: [
      'Meta, TikTok, and Google Ads management',
      'Laser-focused audience targeting',
      'A/B creative testing matrix',
      'Retargeting funnel orchestration'
    ],
    iconName: 'TrendingUp'
  },
  {
    id: 'branding',
    title: 'Branding & Creative Studio',
    description: 'Cohesive visual identity and asset creation designed to elevate your brand’s prestige and perception.',
    details: [
      'High-end visual asset design',
      'Luxury guidelines and color systems',
      'Creative direction & styling',
      'Interactive campaign mockups'
    ],
    iconName: 'Paintbrush'
  },
  {
    id: 'strategy',
    title: 'Content Strategy',
    description: 'Bespoke strategic blueprints outlining exactly what, where, and when to publish to maximize market share.',
    details: [
      'Competitor & whitespace analysis',
      'Brand positioning & messaging guidelines',
      'Content pillar formulation',
      'Conversion-funnel mapping'
    ],
    iconName: 'Compass'
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'luxe-co',
    client: 'Luxe & Co.',
    category: 'Minimalist Fashion Brand',
    title: 'From Static Feed to Lifestyle Movement',
    description: 'We rebuilt their short-form strategy around visual storytelling, showcasing garments in luxury architectural settings.',
    metricValue: '+342%',
    metricLabel: 'Sales Conversion',
    image: '/src/assets/images/creative_campaign_1782466796505.jpg',
    tags: ['Reels Production', 'Instagram Growth', 'Paid Funnels']
  },
  {
    id: 'nouveau-bistro',
    client: 'Nouveau Bistro',
    category: 'Michelin-starred Culinary Experience',
    title: 'Designing the Palette of a Digital Feast',
    description: 'Capturing the precise textures of gourmet dining, leading to viral ASMR sensory reels and full-table reservations.',
    metricValue: '4.2M+',
    metricLabel: 'Monthly Video Views',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    tags: ['ASMR Video', 'Local SMM', 'Influencer Seeding']
  },
  {
    id: 'aura-tech',
    client: 'Aura Home Tech',
    category: 'Smart Home IoT Ecosystem',
    title: 'Translating High Tech Into Cozy Scrolls',
    description: 'Positioning advanced smart-home items as aesthetic daily rituals rather than cold tech features.',
    metricValue: '18.4K',
    metricLabel: 'Waitlist Signups',
    image: '/src/assets/images/social_grid_premium_1782466780129.jpg',
    tags: ['Product Launch', 'TikTok Ads', 'Creators Strategy']
  }
];

export const howWeWorkData: Step[] = [
  {
    number: '01',
    title: 'Discover & Align',
    description: 'We audit your current accounts, research competitor gaps, and define a clear baseline for growth.'
  },
  {
    number: '02',
    title: 'Co-Create & Style',
    description: 'Our creative studio designs high-retention content scripts, visuals, and premium aesthetic templates.'
  },
  {
    number: '03',
    title: 'Launch & Optimize',
    description: 'We launch targeted campaigns and schedule optimized organic content using timing sweet spots.'
  },
  {
    number: '04',
    title: 'Scale & Dominate',
    description: 'Using weekly data readouts, we double down on winning creative structures and scale budgets for maximum ROI.'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Evelyn Vane',
    role: 'Creative Director',
    company: 'Luxe & Co.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    quote: 'Scrollmint completely captured our aesthetic from day one. They did not just manage our feed—they refined our brand message and turned our reels into a massive customer engine.',
    rating: 5
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Founder',
    company: 'Aura Home Tech',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    quote: 'The ROI speaks for itself. Over 18,000 waitlist signups in three weeks through an exceptionally elegant TikTok ad strategy. Truly premium work.',
    rating: 5
  },
  {
    id: '3',
    name: 'Sofia Chen',
    role: 'Marketing lead',
    company: 'Nouveau Bistro',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    quote: 'Every piece of video they deliver is cinematic. Tables are fully booked weeks in advance, and our followers look forward to each release.',
    rating: 5
  }
];

export const portfolioItemsData: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Summer Editorial 26',
    client: 'Luxe & Co.',
    category: 'Fashion Film',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  },
  {
    id: 'p2',
    title: 'The Smart Lamp Aesthetic',
    client: 'Aura Home',
    category: '3D Render Storytelling',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p3',
    title: 'The Art of Plating',
    client: 'Nouveau Bistro',
    category: 'ASMR Cinematic Reel',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p4',
    title: 'Branding Launch Campaign',
    client: 'Vapor Cosmetics',
    category: 'Social Grid & Identity',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  }
];

export const pricingPlansData: PricingPlan[] = [
  {
    id: 'organic-mint',
    name: 'Creative Mint',
    price: '$1,200',
    period: 'month',
    description: 'Perfect for brands looking to establish a premium presence with top-tier short-form content.',
    features: [
      '12 Bespoke Short-form Reels / TikToks',
      'Professional Editing & Hook Strategy',
      'Daily Stories & Feed Scheduling',
      'Basic Community Management',
      'Monthly Strategic Growth Calls'
    ],
    isPopular: false
  },
  {
    id: 'scale-mint',
    name: 'Growth Mint',
    price: '$1,950',
    period: 'month',
    description: 'Our signature engine connecting high-aesthetic content with conversion-focused performance marketing.',
    features: [
      '20 Premium Reels / TikToks per month',
      'Professional Scriptwriting & Sound Design',
      'Meta & TikTok Ad Funnel Construction',
      'Full-Scale Social Grid Management',
      'Continuous Creative A/B Testing',
      'Bi-weekly Reporting & Slack Access'
    ],
    isPopular: true
  },
  {
    id: 'exclusive-mint',
    name: 'Prestige Mint',
    price: 'Custom',
    period: 'quarter',
    description: 'The ultimate bespoke program for luxury and lifestyle brands demanding custom visual production and market capture.',
    features: [
      'Custom Content Shoots on Location',
      'Full Cinematic Brand Direction',
      'Premium Paid Campaign Execution',
      'VIP Influencer & Creator Seeding',
      '24/7 Priority Support & Dedication',
      'Weekly Optimization Scrums'
    ],
    isPopular: false
  }
];

export const faqData: FAQItem[] = [
  {
    question: 'How does Scrollmint capture our specific brand aesthetic?',
    answer: 'Before writing scripts or taking photos, we carry out a comprehensive brand alignment discovery phase. We craft a custom visual blueprint (fonts, color grading, pacing, tone of voice) so every post feels entirely authentic to your brand.'
  },
  {
    question: 'Do you handle the entire video production process?',
    answer: 'Yes! From copywriting, hook selection, scriptwriting, professional filming guidelines (or full on-site shoots), sound design, up to premium subtitling and final publication—we handle it all.'
  },
  {
    question: 'How long until we begin seeing substantial growth?',
    answer: 'Organic content usually starts gaining momentum and compound interest within the first 30 days. For paid campaigns, we usually observe clean conversion optimization indicators within 7 to 10 days of launching the A/B testing matrix.'
  },
  {
    question: 'Are there long-term commitments or contract locks?',
    answer: 'Our standard terms run on a rolling month-to-month basis. We believe in the quality of our results keeping you with us rather than ironclad legal contracts.'
  },
  {
    question: 'Can we blend organic management with paid ads?',
    answer: 'Absolutely. In fact, our Growth Mint tier is specifically designed around this synergistic funnel—using organic content feedback loops to feed our performance ad creatives.'
  }
];
