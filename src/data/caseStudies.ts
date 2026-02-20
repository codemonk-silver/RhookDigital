import type { CaseStudy } from '../types';

export const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    clientName: 'TechFlow Solutions',
    clientLogo: 'https://via.placeholder.com/100/2563eb/ffffff?text=TF',
    industry: 'SaaS',
    problem: 'Struggling with high customer acquisition costs and low organic visibility in a competitive market.',
    solution: 'Implemented comprehensive SEO strategy combined with targeted LinkedIn advertising and content marketing.',
    results: [
      { metric: 'Organic Traffic', value: '340%', change: 'increase' },
      { metric: 'Cost Per Acquisition', value: '45%', change: 'decrease' },
      { metric: 'Marketing Qualified Leads', value: '189%', change: 'increase' }
    ],
    testimonial: {
      quote: 'Nexus transformed our digital presence. The results exceeded our expectations and continue to improve month over month.',
      author: 'Sarah Chen',
      role: 'CMO, TechFlow Solutions'
    },
    featured: true
  },
  {
    id: '2',
    clientName: 'Urban Retail Co',
    clientLogo: 'https://via.placeholder.com/100/059669/ffffff?text=UR',
    industry: 'E-commerce',
    problem: 'Declining foot traffic and need to establish strong online sales channel post-pandemic.',
    solution: 'Omnichannel strategy combining paid social, Google Shopping, and email automation.',
    results: [
      { metric: 'Online Revenue', value: '280%', change: 'increase' },
      { metric: 'Return on Ad Spend', value: '5.2x', change: 'achieved' },
      { metric: 'Customer Lifetime Value', value: '65%', change: 'increase' }
    ],
    testimonial: {
      quote: 'Their data-driven approach helped us navigate digital transformation successfully. Highly recommended.',
      author: 'Marcus Johnson',
      role: 'CEO, Urban Retail Co'
    },
    featured: true
  },
  {
    id: '3',
    clientName: 'HealthFirst Clinics',
    clientLogo: 'https://via.placeholder.com/100/dc2626/ffffff?text=HF',
    industry: 'Healthcare',
    problem: 'Low patient acquisition and poor local search visibility against larger hospital networks.',
    solution: 'Local SEO optimization, reputation management, and targeted Facebook campaigns.',
    results: [
      { metric: 'New Patient Inquiries', value: '156%', change: 'increase' },
      { metric: 'Local Search Visibility', value: 'Top 3', change: 'ranking' },
      { metric: 'Cost Per Lead', value: '38%', change: 'decrease' }
    ],
    testimonial: {
      quote: 'Finally, a marketing partner that understands healthcare compliance while delivering results.',
      author: 'Dr. Emily Rodriguez',
      role: 'Medical Director, HealthFirst'
    },
    featured: false
  },
  {
    id: '4',
    clientName: 'GreenLeaf Organics',
    clientLogo: 'https://via.placeholder.com/100/16a34a/ffffff?text=GL',
    industry: 'CPG',
    problem: 'Entering competitive organic food market with limited brand awareness and budget.',
    solution: 'Influencer partnerships, Instagram growth strategy, and Amazon advertising.',
    results: [
      { metric: 'Social Following', value: '500K+', change: 'grown' },
      { metric: 'Amazon Market Share', value: '12%', change: 'achieved' },
      { metric: 'Brand Awareness', value: '78%', change: 'increase' }
    ],
    testimonial: {
      quote: 'Nexus helped us punch above our weight and compete with established brands.',
      author: 'David Park',
      role: 'Founder, GreenLeaf Organics'
    },
    featured: false
  }
];