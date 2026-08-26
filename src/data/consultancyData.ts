import { 
  CaseStudy, 
  ClientTestimonial, 
  ConsultancyService, 
  Consultant, 
  IndustryCategory 
} from '../types';

export const INDUSTRIES_LIST: IndustryCategory[] = [
  'All',
  'Technology & SaaS',
  'Financial Services & FinTech',
  'Healthcare & Life Sciences',
  'E-Commerce & Retail',
  'Manufacturing & Logistics'
];

export const CONSULTANCY_SERVICES: ConsultancyService[] = [
  {
    id: 'strategy-growth',
    title: 'Enterprise Growth & Market Expansion',
    shortDescription: 'Data-driven go-to-market strategies, pricing models, and international scaling frameworks.',
    fullDescription: 'We help established enterprises and high-growth scale-ups unlock new revenue vectors, restructure commercial models, and capture dominant market share with rigorous strategic roadmaps.',
    iconName: 'TrendingUp',
    badge: 'High Demand',
    keyOutcomes: [
      'Average +48% net new revenue within 12 months',
      'Optimized pricing architecture lifting gross margins by 14-22%',
      'Accelerated international expansion playbook'
    ],
    deliverables: [
      'Comprehensive Market Penetration Matrix',
      'Value-Based Pricing & Packaging Overhaul',
      'Sales Enablement & Pipeline Governance Plan',
      '90-Day Execution Playbook with KPIs'
    ],
    engagementDuration: '6 - 12 Weeks',
    typicalRoi: '4.8x - 7.5x within 18 months',
    bestFor: 'Series B+ companies & Mid-Market Enterprises seeking next-stage growth'
  },
  {
    id: 'digital-transformation',
    title: 'Digital & Cloud Architecture Modernization',
    shortDescription: 'End-to-end legacy migration, AI/ML integration, and scalable enterprise architecture blueprints.',
    fullDescription: 'Modernize legacy systems, eliminate architectural tech debt, and deploy AI-assisted operational pipelines that reduce infrastructure overhead while boosting engineering velocity.',
    iconName: 'Cpu',
    badge: 'Popular',
    keyOutcomes: [
      'Reduced cloud & infrastructure spend by 30-55%',
      '3.5x increase in product release cadence',
      'Enterprise security & compliance audit readiness'
    ],
    deliverables: [
      'Full Stack Architecture Audit & Target State Blueprint',
      'Cloud Migration & Serverless Transition Strategy',
      'Data Lake & AI Automation Integration Roadmap',
      'DevOps CI/CD Acceleration Framework'
    ],
    engagementDuration: '8 - 16 Weeks',
    typicalRoi: '3.6x cost efficiency in Year 1',
    bestFor: 'Enterprises modernizing monolithic tech stacks and adopting modern data architectures'
  },
  {
    id: 'operational-excellence',
    title: 'Operational Excellence & Process Reengineering',
    shortDescription: 'Lean process redesign, automation pipelines, and supply chain resiliency audits.',
    fullDescription: 'Streamline bloated cross-functional workflows, implement intelligent robotic process automation (RPA), and construct resilient global supply chain operations.',
    iconName: 'Layers',
    keyOutcomes: [
      'Average 38% reduction in process cycle time',
      'Automated 60%+ of recurring manual reporting pipelines',
      'Enhanced working capital efficiency'
    ],
    deliverables: [
      'End-to-End Value Stream Mapping',
      'Bottleneck Remediation Blueprint',
      'Process Automation (RPA/AI) Integration Spec',
      'Operational KPI Governance Dashboard'
    ],
    engagementDuration: '6 - 10 Weeks',
    typicalRoi: '$1.8M - $6.2M annual operational savings',
    bestFor: 'Organizations suffering from slow delivery cycles, complex handoffs, or rising OpEx'
  },
  {
    id: 'mergers-acquisitions',
    title: 'M&A Advisory & Technical Due Diligence',
    shortDescription: 'Strategic acquisition screening, valuation audits, synergy modeling, and post-merger integration.',
    fullDescription: 'Protect capital and maximize investment returns with rigorous commercial, technical, and operational due diligence alongside seamless post-acquisition integration plans.',
    iconName: 'GitMerge',
    keyOutcomes: [
      'Identified critical risk factors and valuation adjustments',
      'Post-merger synergy realization at 115% of plan',
      'De-risked software IP & technological compliance'
    ],
    deliverables: [
      'Deep Technical & Security Due Diligence Report',
      'Commercial Synergies & Headcount Integration Model',
      'Day 1 to Day 100 Post-Merger Operational Playbook',
      'Cultural & Leadership Alignment Framework'
    ],
    engagementDuration: '3 - 8 Weeks',
    typicalRoi: 'Risk mitigation & valuation upside preservation',
    bestFor: 'Private Equity funds, venture portfolios, and corporate development teams'
  },
  {
    id: 'org-design-leadership',
    title: 'Organization Design & Change Management',
    shortDescription: 'Agile operating model redesign, leadership alignment, and talent retention structures.',
    fullDescription: 'Realign organizational reporting structures, implement high-velocity agile cross-functional pods, and foster a performance culture that retains top executive talent.',
    iconName: 'Users',
    keyOutcomes: [
      'Resolved organizational friction and unclear ownership',
      'Decreased voluntary executive turnover by 45%',
      'Enhanced cross-departmental decision velocity by 60%'
    ],
    deliverables: [
      'Target Operating Model (TOM) Specifications',
      'RACI Matrix & Executive Decision Rights Framework',
      'Incentive & Compensation Alignment Strategy',
      'Enterprise Change Management Rollout Plan'
    ],
    engagementDuration: '8 - 14 Weeks',
    typicalRoi: '2.5x productivity output lift',
    bestFor: 'High-growth companies experiencing scaling growing pains or post-reorganization'
  },
  {
    id: 'esg-governance',
    title: 'ESG & Sustainable Corporate Governance',
    shortDescription: 'Sustainability roadmap design, carbon footprint audits, and regulatory disclosure readiness.',
    fullDescription: 'Align commercial growth with global sustainability benchmarks (CSRD, SEC, ISSB), carbon optimization, and board-level risk management.',
    iconName: 'ShieldCheck',
    keyOutcomes: [
      'Achieved 100% compliance with new mandatory disclosure regimes',
      'Cut supply chain carbon intensity by 24%',
      'Unlocked green financing & institutional ESG capital'
    ],
    deliverables: [
      'Materiality Assessment & Stakeholder Audit',
      'Scope 1-3 Carbon Footprint Reduction Blueprint',
      'Regulatory Reporting Compliance Dossier',
      'Board Governance & Oversight Toolkit'
    ],
    engagementDuration: '6 - 12 Weeks',
    typicalRoi: 'Lower cost of capital & brand resilience',
    bestFor: 'Public corporations & mid-market firms preparing for institutional ESG scrutiny'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-novapay-fintech',
    title: 'Scaling NovaPay to $120M ARR with 42% OpEx Reduction',
    client: 'NovaPay Global Technologies',
    clientIndustry: 'Financial Services & FinTech',
    clientScale: '500+ employees • $75M ARR at engagement start',
    challenge: 'NovaPay faced plateaued revenue growth due to legacy pricing tiers, high customer acquisition costs ($1,850 CAC), and monolithic settlement backend infrastructure causing frequent transaction timeouts during peak trading hours.',
    strategy: [
      'Conducted deep customer willingness-to-pay research across 400+ enterprise accounts',
      'Designed a multi-tier usage-based pricing architecture',
      'Re-engineered settlement microservices for sub-100ms processing',
      'Restructured enterprise sales pods around vertical specialization'
    ],
    executionDetails: 'Our team embedded 4 senior advisors over 14 weeks, restructuring the core pricing engine while our technical architects migrated legacy settlement queues to event-driven serverless architecture. We aligned customer success incentives to account net retention.',
    metrics: [
      { label: 'ARR Growth', value: '+164%', changeType: 'positive', subtext: '$75M to $120M in 14 mos' },
      { label: 'Gross Margin', value: '+18.5%', changeType: 'positive', subtext: 'From 61% to 79.5%' },
      { label: 'OpEx Savings', value: '$8.4M', changeType: 'positive', subtext: 'Annual recurring reduction' },
      { label: 'System Uptime', value: '99.99%', changeType: 'positive', subtext: 'Zero peak degradation' }
    ],
    testimonial: {
      quote: "SME Consultancy transformed our business trajectory. Their strategic clarity combined with hands-on architectural execution took us from a struggling scale-up to a dominant market leader preparing for our Series D round.",
      author: 'Marcus Vance',
      role: 'Chief Executive Officer & Co-Founder',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
    },
    duration: '14 Weeks Engagement',
    deliverables: [
      'Usage-Based Monetization Framework',
      'Real-Time Settlement Architecture Blueprint',
      'Enterprise Sales Compensation Model',
      'Executive KPI Board Deck'
    ],
    leadConsultant: 'Dr. Helena Chen (ex-McKinsey Partner)',
    featured: true,
    tags: ['Pricing Strategy', 'FinTech', 'Cloud Modernization', 'Scale-up']
  },
  {
    id: 'case-medivault-health',
    title: 'Modernizing Clinical Workflows for 2.4M Patient Records',
    client: 'MediVault Health Network',
    clientIndustry: 'Healthcare & Life Sciences',
    clientScale: '18 Regional Medical Centers • 4,200 Clinicians',
    challenge: 'Clinicians spent an average of 3.2 hours daily on fragmented EHR documentation, leading to physician burnout, patient intake bottlenecks, and compliance vulnerabilities across disparate legacy hospital databases.',
    strategy: [
      'Mapped 120+ clinical intake and diagnostic workflows across 18 centers',
      'Architected a unified HIPAA-compliant FHIR data exchange layer',
      'Implemented automated speech-to-structured clinical notes workflow',
      'Trained 4,000+ medical staff via a high-touch change management campaign'
    ],
    executionDetails: 'SME Consultancy partnered directly with Chief Medical Officers and clinical directors over a 16-week period. We phased the rollout across 3 anchor hospitals before expanding network-wide, establishing clinical governance councils to maintain data integrity.',
    metrics: [
      { label: 'Doc Time Reduced', value: '-65%', changeType: 'positive', subtext: '1.1 hrs saved/physician/day' },
      { label: 'Patient Throughput', value: '+34%', changeType: 'positive', subtext: 'Same-day appointments' },
      { label: 'Annual Savings', value: '$14.2M', changeType: 'positive', subtext: 'Overtime & admin costs' },
      { label: 'Compliance Score', value: '100%', changeType: 'positive', subtext: 'Zero HIPAA findings' }
    ],
    testimonial: {
      quote: "The impact on our clinical staff was immediate and profound. SME Consultancy didn't just deliver a technology recommendation; they sat in the ER with our doctors and redesigned our operating reality with immense empathy and precision.",
      author: 'Dr. Arthur Sterling, MD',
      role: 'Chief Medical Officer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
    },
    duration: '16 Weeks Engagement',
    deliverables: [
      'FHIR Unified Data Pipeline Architecture',
      'Clinical Change Management Playbook',
      'Intake Automation Specs',
      'Physician Training Curriculum'
    ],
    leadConsultant: 'Julian Thorne (Healthcare Practice Lead)',
    featured: true,
    tags: ['Healthcare', 'Workflow Automation', 'EHR Integration', 'Change Leadership']
  },
  {
    id: 'case-strata-saas',
    title: 'Enterprise GTM Pivot: $18M Pipeline in 90 Days',
    client: 'Strata Cloud Infrastructure',
    clientIndustry: 'Technology & SaaS',
    clientScale: 'Developer Tooling • $30M ARR',
    challenge: 'Strata relied heavily on low-ticket product-led growth (PLG) self-serve subscriptions ($49/mo) and struggled to close 6-figure enterprise deals despite high demand from Fortune 500 engineering directors.',
    strategy: [
      'Created an Enterprise Tier featuring SOC2, SSO, audit logging, and dedicated SLA tiers',
      'Formulated the Top-Down Account-Based Marketing (ABM) strategy targeting 200 key accounts',
      'Recruited and coached the inaugural Enterprise Strategic Sales team',
      'Implemented value-realization calculator for prospective enterprise buyers'
    ],
    executionDetails: 'Within 90 days, we built the enterprise product packaging, established the deal review board, and directly co-piloted the first 15 enterprise client pitches with Strata’s executive team.',
    metrics: [
      { label: 'Qualified Pipeline', value: '$18.4M', changeType: 'positive', subtext: 'Generated in first 90 days' },
      { label: 'Avg Deal Size', value: '+420%', changeType: 'positive', subtext: 'From $18k to $94k ACV' },
      { label: 'Sales Cycle', value: '-35%', changeType: 'positive', subtext: 'Shortened from 110 to 72 days' },
      { label: 'Win Rate', value: '41%', changeType: 'positive', subtext: 'Enterprise competitive bids' }
    ],
    testimonial: {
      quote: "SME Consultancy gave us the exact playbook we needed to move upmarket. In our first quarter following their engagement, we signed our three largest contracts in company history.",
      author: 'Sophia Zhang',
      role: 'Chief Revenue Officer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80'
    },
    duration: '10 Weeks Engagement',
    deliverables: [
      'Enterprise Packaging & Security Matrix',
      'ABM Outreach Playbook',
      'Enterprise Sales Battlecards & Objection Playbook',
      'Deal Desk Governance Framework'
    ],
    leadConsultant: 'Robert Mercer (Commercial Strategy Director)',
    featured: true,
    tags: ['SaaS', 'GTM Strategy', 'Upmarket Pivot', 'Sales Enablement']
  },
  {
    id: 'case-aerologix-supply',
    title: 'Global Supply Chain Resiliency & 31% Inventory Optimization',
    client: 'AeroLogix Global Distribution',
    clientIndustry: 'Manufacturing & Logistics',
    clientScale: '12 Distribution Hubs • $450M Annual Throughput',
    challenge: 'Supply chain disruption and unpredictable lead times caused $22M in stranded excess buffer stock while critical high-margin SKUs frequently suffered 8-week stockouts.',
    strategy: [
      'Implemented dynamic multi-echelon inventory optimization (MEIO)',
      'Deployed real-time telemetry and supplier risk scoring algorithms',
      'Renegotiated Master Service Agreements (MSAs) with tier-1 freight carriers',
      'Established rapid fulfillment micro-hubs in key metro markets'
    ],
    executionDetails: 'We restructured demand forecasting from static monthly projections to machine-learning probabilistic demand models, freeing up substantial working capital within 4 months.',
    metrics: [
      { label: 'Working Capital Freed', value: '$26.8M', changeType: 'positive', subtext: 'Inventory holding reduction' },
      { label: 'Stockout Rate', value: '< 1.2%', changeType: 'positive', subtext: 'Down from 14.8%' },
      { label: 'On-Time In-Full', value: '98.7%', changeType: 'positive', subtext: 'From 84.1% baseline' },
      { label: 'Freight Costs', value: '-18%', changeType: 'positive', subtext: 'Route & contract renegotiation' }
    ],
    testimonial: {
      quote: "The financial turnaround was breathtaking. SME Consultancy unlocked over $26 million in trapped cash while dramatically elevating our customer delivery satisfaction.",
      author: 'Henrik Lindqvist',
      role: 'VP of Global Supply Chain',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80'
    },
    duration: '12 Weeks Engagement',
    deliverables: [
      'Multi-Echelon Inventory Optimization Model',
      'Supplier Risk & Redundancy Matrix',
      'Carrier Rate Renegotiation Dossier',
      'Real-Time Warehouse KPI Dashboard'
    ],
    leadConsultant: 'Julian Thorne',
    featured: false,
    tags: ['Supply Chain', 'Logistics', 'Cost Optimization', 'Operations']
  },
  {
    id: 'case-verve-retail',
    title: 'Omnichannel Digital Transformation for Luxury Fashion Retailer',
    client: 'Verve & Co. Luxury Goods',
    clientIndustry: 'E-Commerce & Retail',
    clientScale: '84 Flagship Boutiques • $210M Omnichannel Sales',
    challenge: 'Siloed in-store POS and online e-commerce stacks resulted in disjointed customer profiles, lost VIP clienteling sales, and return fraud eating into net margins.',
    strategy: [
      'Unified online and physical boutique CRM into real-time VIP Clienteling app',
      'Engineered localized click-and-collect and store-as-fulfillment center model',
      'Overhauled loyalty tier incentives and personalized recommendation algorithms',
      'Conducted store associate digital enablement across 84 boutiques'
    ],
    executionDetails: 'We bridged the digital and physical retail experience, equipping store associates with personalized client styling data that increased average transaction values significantly.',
    metrics: [
      { label: 'VIP Repeat Rate', value: '+54%', changeType: 'positive', subtext: 'Within 6 months of launch' },
      { label: 'Omnichannel AOV', value: '+38%', changeType: 'positive', subtext: 'From $340 to $470' },
      { label: 'Return Processing', value: '-60%', changeType: 'positive', subtext: 'Automated reverse logistics' },
      { label: 'E-Commerce Margin', value: '+12%', changeType: 'positive', subtext: 'Lower return overhead' }
    ],
    testimonial: {
      quote: "SME Consultancy understood the delicate balance between high-touch luxury clienteling and modern digital efficiency. Our boutique managers and VIP clients are thrilled.",
      author: 'Camille Laurent',
      role: 'Chief Digital Officer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80'
    },
    duration: '14 Weeks Engagement',
    deliverables: [
      'Omnichannel Architecture Specification',
      'VIP Clienteling Application UX & Workflow',
      'Store Fulfillment & Reverse Logistics Plan',
      'Associate Digital Training Toolkit'
    ],
    leadConsultant: 'Dr. Helena Chen',
    featured: false,
    tags: ['Retail', 'Omnichannel', 'Digital Transformation', 'Customer Experience']
  }
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'test-1',
    clientName: 'Sarah Jenkins',
    clientTitle: 'Chief Operating Officer',
    companyName: 'OmniHealth Care Network',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    quote: 'SME Consultancy brought unmatched analytical rigor to our reorganization. They diagnosed operational gridlocks we had lived with for years and delivered solutions that paid for themselves in under four months.',
    rating: 5,
    industry: 'Healthcare & Life Sciences',
    serviceCategory: 'Operational Excellence',
    highlightMetric: 'Saved $14.2M OpEx in Year 1',
    year: '2025',
    verified: true
  },
  {
    id: 'test-2',
    clientName: 'David K. Goldstein',
    clientTitle: 'Managing Director & Partner',
    companyName: 'Crestview Capital Partners',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    quote: 'When evaluating high-stakes tech acquisitions, SME Consultancy is our first call. Their technical and commercial due diligence uncovered hidden architectural risks that saved us tens of millions in valuation adjustments.',
    rating: 5,
    industry: 'Financial Services & FinTech',
    serviceCategory: 'M&A & Due Diligence',
    highlightMetric: 'De-risked $340M Acquisition',
    year: '2025',
    verified: true
  },
  {
    id: 'test-3',
    clientName: 'Elena Rostova',
    clientTitle: 'Founder & CEO',
    companyName: 'HyperScale AI',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'The team at SME Consultancy did not just deliver slides—they rolled up their sleeves and built our entire enterprise pricing engine and go-to-market structure. Our Series B valuation quadrupled as a direct result.',
    rating: 5,
    industry: 'Technology & SaaS',
    serviceCategory: 'Enterprise Growth',
    highlightMetric: '4x Valuation Multiplier',
    year: '2026',
    verified: true
  },
  {
    id: 'test-4',
    clientName: 'Jonathan Rivera',
    clientTitle: 'Chief Technology Officer',
    companyName: 'Beacon Financial Group',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    quote: 'Migrating legacy mainframe financial processing to an elastic cloud architecture was a monumental challenge. SME Consultancy provided the architecture blueprints and governance that made the transition flawless with zero downtime.',
    rating: 5,
    industry: 'Financial Services & FinTech',
    serviceCategory: 'Digital Modernization',
    highlightMetric: '99.999% Reliability Met',
    year: '2025',
    verified: true
  },
  {
    id: 'test-5',
    clientName: 'Claire Beaumont',
    clientTitle: 'SVP of Customer Experience',
    companyName: 'Luxe Brands International',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
    quote: 'Their customer journey diagnostics and omnichannel workflow revamp turned our retail boutiques into connected experience hubs. Customer lifetime value increased by 38% in the first two quarters.',
    rating: 5,
    industry: 'E-Commerce & Retail',
    serviceCategory: 'Customer Experience',
    highlightMetric: '+38% Customer LTV',
    year: '2026',
    verified: true
  },
  {
    id: 'test-6',
    clientName: 'Michael Thorne',
    clientTitle: 'Chief Supply Chain Officer',
    companyName: 'Continental Logistics Group',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    quote: 'In the middle of global freight volatility, SME Consultancy stabilized our fulfillment network and cut our inventory carrying costs by nearly a third. A truly elite advisory group.',
    rating: 5,
    industry: 'Manufacturing & Logistics',
    serviceCategory: 'Operational Excellence',
    highlightMetric: '31% Inventory Reduction',
    year: '2025',
    verified: true
  }
];

export const CONSULTANTS: Consultant[] = [
  {
    id: 'cons-helena',
    name: 'Dr. Helena Chen',
    role: 'Senior Managing Partner & Growth Practice Lead',
    practiceArea: 'Commercial Strategy & Pricing Optimization',
    experienceYears: 18,
    bio: 'Former Senior Partner at McKinsey & Company and Head of Strategy at a public FinTech firm. Holds a PhD in Applied Economics from Stanford.',
    formerFirms: ['McKinsey & Company', 'Stanford University', 'Stripe Advisory'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    achievements: ['Advised 60+ C-Suite Executives', '$2.4B Cumulative Enterprise Value Created'],
    availableForDiagnostic: true
  },
  {
    id: 'cons-julian',
    name: 'Julian Thorne',
    role: 'Partner & Head of Digital Transformation',
    practiceArea: 'Cloud Architecture, AI Systems & Tech M&A',
    experienceYears: 15,
    bio: 'Ex-Google Cloud Principal Architect and Bain & Company Practice Director. Specializes in complex distributed systems modernization and AI workflow orchestration.',
    formerFirms: ['Google Cloud', 'Bain & Company', 'MIT Sloan'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    achievements: ['Led 45+ Enterprise Cloud Migrations', 'Technical Due Diligence on $5B+ in Deals'],
    availableForDiagnostic: true
  },
  {
    id: 'cons-marcus',
    name: 'Marcus Sterling',
    role: 'Partner & Head of Operational Excellence',
    practiceArea: 'Lean Reengineering & Supply Chain Resiliency',
    experienceYears: 16,
    bio: 'Former VP of Global Operations at Tesla and Boston Consulting Group (BCG) Principal. Expert in end-to-end supply chain optimization and robotics automation.',
    formerFirms: ['Tesla Motors', 'Boston Consulting Group', 'Wharton'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    achievements: ['Delivered $180M+ in Verified OpEx Reductions', 'Author of "Resilient Velocity"'],
    availableForDiagnostic: true
  },
  {
    id: 'cons-ananya',
    name: 'Ananya Deshmukh',
    role: 'Principal & Head of Organization Design',
    practiceArea: 'Executive Governance, TOM & Change Leadership',
    experienceYears: 12,
    bio: 'Former Director of Organizational Effectiveness at Bridgewater Associates and Harvard Business School fellow. Focuses on high-performance operating models.',
    formerFirms: ['Bridgewater Associates', 'Deloitte Monitor', 'Harvard Business School'],
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    achievements: ['Restructured 35+ Mid-Market & Enterprise TOMs', 'Published author on executive decision rights'],
    availableForDiagnostic: true
  }
];

export const CONSULTATION_PACKAGES = [
  {
    id: 'discovery_30',
    title: '30-Minute Strategic Diagnostic',
    subtitle: 'Complimentary Executive Discovery',
    duration: '30 Minutes',
    price: 'Complimentary',
    idealFor: 'CEOs, CTOs & VPs evaluating strategic initiatives, potential bottlenecks, or initial scope fit.',
    features: [
      'Direct 1-on-1 session with a Senior Practice Partner',
      'Rapid diagnostic of core organizational bottlenecks',
      'High-level feasibility & ROI opportunity benchmark',
      'Summary diagnostic memo & recommended next steps'
    ],
    badge: 'Most Popular Initial Step',
    buttonText: 'Book Free Diagnostic',
    isFree: true
  },
  {
    id: 'strategy_60',
    title: '60-Minute Executive Deep Dive',
    subtitle: 'Focused Problem-Solving Session',
    duration: '60 Minutes',
    price: '$750 (Credited towards engagement)',
    idealFor: 'Leadership teams with a specific initiative (e.g. pricing restructure, cloud overhaul, M&A prep).',
    features: [
      'Pre-meeting briefing document review by our partners',
      'Structured 60-min interactive whiteboard strategy session',
      'Detailed Risk & Opportunity Assessment Report',
      'Customized 90-Day Execution Roadmap & resource estimate',
      'Full recording, transcripts & executive slide summary'
    ],
    badge: 'High Impact',
    buttonText: 'Reserve Deep Dive',
    isFree: false
  },
  {
    id: 'architecture_workshop',
    title: 'Half-Day Executive Workshop',
    subtitle: 'Multi-Stakeholder Alignment & Blueprinting',
    duration: '3.5 Hours',
    price: '$2,800 (Credited towards engagement)',
    idealFor: 'Executive teams preparing for annual strategic planning, reorganizations, or major tech migrations.',
    features: [
      'Led by 2 Senior Partners with pre-workshop stakeholder interviews',
      'Cross-functional alignment on KPIs, friction points & dependencies',
      'Target Operating Model / Architecture Blueprint delivery',
      'Comprehensive financial modeling & business case documentation',
      'Dedicated post-workshop Q&A advisory period (2 weeks)'
    ],
    badge: 'Executive Suite',
    buttonText: 'Schedule Workshop',
    isFree: false
  },
  {
    id: 'enterprise_rfp',
    title: 'Custom Enterprise RFP / Advisory Retainer',
    subtitle: 'Tailored Transformation Scope',
    duration: 'Custom Timeline',
    price: 'Custom Scope',
    idealFor: 'Mid-market & Fortune 1000 organizations seeking dedicated consulting pods or multi-month execution.',
    features: [
      'Custom dedicated pod staffing (Partner, Principal, Data Analysts)',
      'Formal RFP submission & SLA alignment within 48 hours',
      'Strict NDA & master services agreement framework',
      'Embedded on-site or hybrid transformation delivery'
    ],
    badge: 'Full Transformation',
    buttonText: 'Submit Scope / RFP',
    isFree: false
  }
];

export const AVAILABLE_TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM'
];

export const FAQ_ITEMS = [
  {
    question: 'How do your consulting engagements typically work?',
    answer: 'We operate on focused, outcome-based sprint cycles (typically 6 to 16 weeks) rather than open-ended billing. Our engagements begin with a 2-week Deep Diagnostic, followed by the Strategic Blueprint, hands-on Execution Co-piloting, and final Governance Handover. We embed directly with your leadership and engineering teams to ensure lasting organizational adoption.'
  },
  {
    question: 'What makes SME Consultancy different from traditional consulting firms?',
    answer: 'Unlike traditional firms that assign junior generalists, every SME Consultancy engagement is directly led and delivered by former C-suite executives and senior practice partners (ex-McKinsey, Google, Bain, Tesla). We do not just deliver slide decks—we co-pilot the technical, commercial, and operational execution directly alongside your teams.'
  },
  {
    question: 'Is the 30-minute Initial Diagnostic session truly complimentary?',
    answer: 'Yes. The 30-minute diagnostic is 100% complimentary and completely non-binding. It is designed to quickly assess whether your challenge aligns with our core competencies, evaluate your potential ROI, and provide immediate strategic clarity.'
  },
  {
    question: 'How do you handle confidentiality and proprietary business data?',
    answer: 'We maintain bank-grade confidentiality standards. We sign mutual Non-Disclosure Agreements (NDAs) prior to any deep technical or financial review. All client deliverables, codebases, and financial models remain 100% your exclusive intellectual property.'
  },
  {
    question: 'What is your typical return on investment (ROI)?',
    answer: 'Across our historical client engagements, our clients have experienced an average ROI of 4.8x within 18 months of engagement completion, through a combination of net-new top-line revenue, improved gross margins, and operational expenditure reductions.'
  },
  {
    question: 'Can you work with our existing tools and internal engineering/sales teams?',
    answer: 'Yes. We integrate seamlessly with your existing technology stacks (AWS, GCP, Azure, Salesforce, Snowflake, Datadog) and collaboration tools (Slack, Jira, Linear, Notion, GitHub). We view our role as an execution catalyst that amplifies your internal team’s velocity.'
  }
];
