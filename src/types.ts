export type IndustryCategory = 
  | 'All' 
  | 'Technology & SaaS' 
  | 'Financial Services & FinTech' 
  | 'Healthcare & Life Sciences' 
  | 'E-Commerce & Retail' 
  | 'Manufacturing & Logistics';

export interface Metric {
  label: string;
  value: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  subtext?: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  clientTitle: string;
  companyName: string;
  companyLogo?: string;
  avatarUrl: string;
  quote: string;
  fullStory?: string;
  rating: number;
  industry: IndustryCategory;
  serviceCategory: string;
  highlightMetric: string;
  year: string;
  verified: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  clientIndustry: IndustryCategory;
  clientScale: string;
  challenge: string;
  strategy: string[];
  executionDetails: string;
  metrics: Metric[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    avatar: string;
  };
  duration: string;
  deliverables: string[];
  leadConsultant: string;
  featured: boolean;
  tags: string[];
}

export interface ConsultancyService {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  keyOutcomes: string[];
  deliverables: string[];
  engagementDuration: string;
  typicalRoi: string;
  bestFor: string;
  badge?: string;
}

export interface Consultant {
  id: string;
  name: string;
  role: string;
  practiceArea: string;
  experienceYears: number;
  bio: string;
  formerFirms: string[];
  avatar: string;
  achievements: string[];
  availableForDiagnostic: boolean;
}

export type ConsultationFormat = 
  | 'discovery_30' 
  | 'strategy_60' 
  | 'architecture_workshop' 
  | 'enterprise_rfp';

export interface BookingSubmission {
  id: string;
  referenceCode: string;
  createdAt: string;
  status: 'confirmed' | 'pending_review' | 'rescheduled' | 'cancelled';
  
  // Consultation specifics
  consultationFormat: ConsultationFormat;
  serviceId: string;
  serviceTitle: string;
  
  // Date & Time
  date: string;
  timeSlot: string;
  timeZone: string;
  
  // Client info
  fullName: string;
  workEmail: string;
  companyName: string;
  phone: string;
  industry: string;
  companyRevenue: string;
  companySize: string;
  projectOverview: string;
  primaryGoal: string;
  
  // Assigned consultant
  assignedLead: string;
  meetingLink: string;
}

export interface RoiCalculationInput {
  industry: string;
  currentRevenue: number;
  teamSize: number;
  primaryObjective: 'accelerate_growth' | 'cost_reduction' | 'tech_modernization' | 'operational_efficiency';
  timelineMonths: number;
}

export interface RoiCalculationResult {
  estimatedUpside: number;
  efficiencyGainPercentage: number;
  estimatedCostSavings: number;
  recommendedServiceId: string;
  recommendedTrack: string;
  paybackPeriodMonths: number;
}
