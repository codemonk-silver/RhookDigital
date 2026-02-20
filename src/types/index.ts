export type ServiceCategory = 'SEO' | 'Social Media' | 'Paid Ads' | 'Email Marketing' | 'Branding' | 'Analytics';

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  tools: string[];
  icon: string;
  process: {
    step: number;
    title: string;
    description: string;
  }[];
}

export interface CaseStudy {
  id: string;
  clientName: string;
  clientLogo: string;
  industry: string;
  problem: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    change: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  featured: boolean;
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  company: string;
  email: string;
  serviceInterest: string;
  budgetRange: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
  createdAt: string;
}

export interface StoreState {
  services: Service[];
  caseStudies: CaseStudy[];
  submissions: ContactSubmission[];
  addService: (service: Service) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;
  addCaseStudy: (caseStudy: CaseStudy) => void;
  updateCaseStudy: (id: string, caseStudy: Partial<CaseStudy>) => void;
  deleteCaseStudy: (id: string) => void;
  addSubmission: (submission: ContactSubmission) => void;
  updateSubmissionStatus: (id: string, status: ContactSubmission['status']) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}