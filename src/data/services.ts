import type { Service } from '../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: '1',
    title: 'SEO Optimization',
    category: 'SEO',
    shortDescription: 'Dominate search rankings with data-driven SEO strategies that drive organic growth.',
    fullDescription: 'Our comprehensive SEO services help your business rank higher in search results, driving qualified organic traffic that converts. We combine technical expertise with content strategy to deliver sustainable growth.',
    benefits: [
      'Increased organic traffic by 150%+ on average',
      'Higher conversion rates from qualified leads',
      'Long-term sustainable growth',
      'Comprehensive competitor analysis'
    ],
    tools: ['Google Analytics', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'Search Console'],
    icon: 'Search',
    process: [
      { step: 1, title: 'Audit', description: 'Comprehensive technical and content audit' },
      { step: 2, title: 'Strategy', description: 'Keyword research and roadmap development' },
      { step: 3, title: 'Optimize', description: 'On-page and technical optimizations' },
      { step: 4, title: 'Scale', description: 'Content creation and link building' }
    ]
  },
  {
    id: '2',
    title: 'Social Media Marketing',
    category: 'Social Media',
    shortDescription: 'Build brand authority and engagement across all major social platforms.',
    fullDescription: 'We create and execute social media strategies that build meaningful connections with your audience. From content creation to community management, we handle it all.',
    benefits: [
      '3x average engagement rate increase',
      'Consistent brand voice across platforms',
      'Data-driven content calendar',
      'Real-time performance monitoring'
    ],
    tools: ['Meta Business Suite', 'Hootsuite', 'Sprout Social', 'Canva', 'Buffer'],
    icon: 'Share2',
    process: [
      { step: 1, title: 'Research', description: 'Audience analysis and competitor review' },
      { step: 2, title: 'Create', description: 'Content strategy and calendar planning' },
      { step: 3, title: 'Publish', description: 'Scheduled posting and community management' },
      { step: 4, title: 'Optimize', description: 'Performance analysis and iteration' }
    ]
  },
  {
    id: '3',
    title: 'Paid Ads Management',
    category: 'Paid Ads',
    shortDescription: 'Maximize ROAS with precision-targeted campaigns on Google and Meta.',
    fullDescription: 'Our certified PPC specialists create and manage high-performing campaigns that maximize your return on ad spend. We continuously optimize for better results.',
    benefits: [
      'Average 4.5x ROAS for clients',
      'Advanced audience targeting',
      'Real-time bid optimization',
      'Cross-platform attribution'
    ],
    tools: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Google Tag Manager', 'Optmyzr'],
    icon: 'Target',
    process: [
      { step: 1, title: 'Setup', description: 'Account structure and tracking implementation' },
      { step: 2, title: 'Launch', description: 'Campaign creation and initial testing' },
      { step: 3, title: 'Optimize', description: 'A/B testing and bid management' },
      { step: 4, title: 'Scale', description: 'Budget expansion and audience broadening' }
    ]
  },
  {
    id: '4',
    title: 'Email Marketing',
    category: 'Email Marketing',
    shortDescription: 'Convert subscribers into customers with personalized email automation.',
    fullDescription: 'We design and execute email marketing strategies that nurture leads and drive conversions. From welcome sequences to re-engagement campaigns, we optimize every touchpoint.',
    benefits: [
      'Average 35% open rate improvement',
      'Automated revenue generation',
      'Segmented personalization',
      'Compliance and deliverability focus'
    ],
    tools: ['Klaviyo', 'Mailchimp', 'HubSpot', 'Iterable', 'Litmus'],
    icon: 'Mail',
    process: [
      { step: 1, title: 'Strategy', description: 'Lifecycle mapping and segmentation' },
      { step: 2, title: 'Design', description: 'Template creation and brand alignment' },
      { step: 3, title: 'Automate', description: 'Workflow setup and trigger configuration' },
      { step: 4, title: 'Optimize', description: 'Testing and performance refinement' }
    ]
  },
  {
    id: '5',
    title: 'Branding & Design',
    category: 'Branding',
    shortDescription: 'Create memorable brand experiences that resonate with your target audience.',
    fullDescription: 'We build comprehensive brand identities that communicate your unique value proposition. From visual design to brand voice, we ensure consistency across all touchpoints.',
    benefits: [
      'Cohesive brand identity system',
      'Market differentiation',
      'Scalable design systems',
      'Brand guidelines documentation'
    ],
    tools: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Brandfolder'],
    icon: 'Palette',
    process: [
      { step: 1, title: 'Discover', description: 'Brand audit and market research' },
      { step: 2, title: 'Define', description: 'Positioning and messaging strategy' },
      { step: 3, title: 'Design', description: 'Visual identity development' },
      { step: 4, title: 'Deploy', description: 'Guidelines and asset creation' }
    ]
  },
  {
    id: '6',
    title: 'Web Analytics',
    category: 'Analytics',
    shortDescription: 'Transform data into actionable insights that drive business decisions.',
    fullDescription: 'We implement comprehensive analytics solutions that give you visibility into every aspect of your marketing performance. Make data-driven decisions with confidence.',
    benefits: [
      'Custom dashboard creation',
      'Attribution modeling',
      'Conversion rate optimization',
      'Predictive analytics'
    ],
    tools: ['Google Analytics 4', 'BigQuery', 'Looker Studio', 'Mixpanel', 'Hotjar'],
    icon: 'BarChart3',
    process: [
      { step: 1, title: 'Audit', description: 'Current state analysis and gap identification' },
      { step: 2, title: 'Implement', description: 'Tracking setup and data layer configuration' },
      { step: 3, title: 'Visualize', description: 'Dashboard creation and reporting setup' },
      { step: 4, title: 'Analyze', description: 'Insight generation and recommendation' }
    ]
  }
];