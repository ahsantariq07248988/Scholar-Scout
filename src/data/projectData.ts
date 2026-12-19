export const CONTACT_INFO = {
  brandName: 'Scholar Scout',
  tagline: 'CSC Acceptance Letter Outreach',
  headlineTag:
    'China CSC Active Nationwide • South Korea, Italy, Ireland, Turkey & More Coming Soon',
  ownerName: 'Hussnain Tariq',
  phoneDisplay: '03261066809',
  phoneFormatted: '+92 326 1066809',
  whatsappNumber: '923261066809',
};

export interface PipelineStage {
  id: number;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  statLabel: string;
  statValue: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 1,
    stepNumber: 'Step 01',
    title: 'Nationwide Targeting',
    subtitle: 'All CSC-eligible universities across China',
    description:
      'Covers universities across every province in China, with optional filters whenever you want to narrow by city, tier, or department.',
    highlights: [
      'Nationwide coverage across all provinces',
      'Optional filters by tier, city, or major',
    ],
    statLabel: 'Reach',
    statValue: 'All of China',
  },
  {
    id: 2,
    stepNumber: 'Step 02',
    title: 'Supervisor Discovery',
    subtitle: 'Verified faculty contacts in your exact field',
    description:
      'Identifies active supervisors in relevant university departments and prepares clean, verified outreach lists.',
    highlights: [
      'Targets active professors in your discipline',
      'Verifies contact readiness before outreach',
    ],
    statLabel: 'Discovery',
    statValue: 'Verified Faculty',
  },
  {
    id: 3,
    stepNumber: 'Step 03',
    title: 'Research Alignment',
    subtitle: 'Only reaches labs that fit your background',
    description:
      'Evaluates your CV and research interests against each supervisor’s focus so irrelevant departments are skipped automatically.',
    highlights: [
      'Matches your profile to relevant labs',
      'Prioritizes high-fit supervisors first',
    ],
    statLabel: 'Precision',
    statValue: 'High Fit Only',
  },
  {
    id: 4,
    stepNumber: 'Step 04',
    title: 'Tailored Drafting',
    subtitle: 'Individualized emails, never mass templates',
    description:
      'Every professor receives a unique letter connecting your skills to their lab’s research, paired cleanly with your academic CV.',
    highlights: [
      'Written individually for each supervisor',
      'Academic CV attached automatically',
    ],
    statLabel: 'Outreach Style',
    statValue: '100% Custom',
  },
  {
    id: 5,
    stepNumber: 'Step 05',
    title: 'Timed Delivery',
    subtitle: 'Delivered cleanly during local office hours',
    description:
      'Sends outreach smoothly at an appropriate academic pace and timing so your emails arrive when supervisors check their inbox.',
    highlights: [
      'Natural pacing to protect deliverability',
      'Timed for destination academic hours',
    ],
    statLabel: 'Scheduling',
    statValue: 'Office Hours',
  },
  {
    id: 6,
    stepNumber: 'Step 06',
    title: 'Reply Protection',
    subtitle: 'Follow-ups stop the moment a professor replies',
    description:
      'Monitors responses continuously, sends a polite reminder only when needed, and protects replied threads immediately.',
    highlights: [
      'Polite follow-up only if no reply arrives',
      'Instant auto-pause on every response',
    ],
    statLabel: 'Safety',
    statValue: 'Auto-Paused',
  },
];

export interface OutreachTrack {
  id: string;
  label: string;
  universityType: string;
  discipline: string;
  recipientLabel: string;
  fitScore: number;
  summaryPoints: string[];
  focusHighlight: string;
  angles: {
    name: string;
    subject: string;
    wordCount: number;
  }[];
}

export const OUTREACH_TRACKS: OutreachTrack[] = [
  {
    id: 'engineering',
    label: 'Engineering & AI',
    universityType: 'Tier-1 Research University · China',
    discipline: 'Energy Systems & Intelligent Control',
    recipientLabel: 'Matched Supervisor · Energy & Control Lab',
    fitScore: 92,
    focusHighlight:
      'Connects your computational modeling and experimental background directly to the supervisor’s current lab direction.',
    summaryPoints: [
      'Lab focus aligned with your thesis & technical skills',
      'Recent faculty research direction referenced in context',
      'Department outreach volume kept strictly respectful',
    ],
    angles: [
      {
        name: 'Research Fit',
        subject:
          'Prospective PhD Applicant (2027 CSC Scholarship): Physics-Informed Energy & Control Systems',
        wordCount: 210,
      },
      {
        name: 'Technical Focus',
        subject:
          '2027 CSC PhD Inquiry: Computational Modeling & Applied Diagnostics in Your Research Group',
        wordCount: 195,
      },
    ],
  },
  {
    id: 'materials',
    label: 'Chemistry & Materials',
    universityType: 'C9 League University · China',
    discipline: 'Computational & Functional Materials',
    recipientLabel: 'Matched Supervisor · Advanced Materials Group',
    fitScore: 89,
    focusHighlight:
      'Aligns your synthesis and characterization experience with the group’s ongoing functional materials projects.',
    summaryPoints: [
      'Matches your lab methods with active group topics',
      'Tailored academic tone suited for top-tier supervisors',
      'Academic CV paired cleanly for fast supervisor review',
    ],
    angles: [
      {
        name: 'Research Fit',
        subject:
          'Prospective PhD Applicant (2027 CSC): Multiscale Modeling & Functional Materials Design',
        wordCount: 205,
      },
      {
        name: 'Applied Lab Focus',
        subject:
          '2027 CSC Scholarship PhD Inquiry: Experimental & Computational Materials Collaboration',
        wordCount: 190,
      },
    ],
  },
];

export interface CustomizationOption {
  id: string;
  title: string;
  badge: string;
  description: string;
}

export const CUSTOMIZATION_OPTIONS: CustomizationOption[] = [
  {
    id: 'all-china-filters',
    title: 'All-China Coverage with Smart Filters',
    badge: 'Province, City or Tier',
    description:
      'Reach eligible universities across all of China, or apply filters for specific provinces, cities, tiers, or your own shortlist.',
  },
  {
    id: 'field-adaptation',
    title: 'Adapted to Any Research Major',
    badge: 'All Disciplines',
    description:
      'Works across Engineering, Computer Science, Chemistry, Medical, Biotech, Economics, Agriculture, and all CSC fields.',
  },
  {
    id: 'degree-level',
    title: 'PhD, Master’s or Postdoc Focus',
    badge: 'Degree Tailored',
    description:
      'Adapts academic tone, CV pairing, and outreach focus to match Master’s, PhD, or Postdoc supervision requirements.',
  },
  {
    id: 'sender-scaling',
    title: 'Managed Daily Pacing',
    badge: 'Safe Delivery',
    description:
      'Sends outreach at a natural, steady pace during academic office hours to keep inbox placement strong.',
  },
  {
    id: 'pitch-cv',
    title: 'Custom Pitch Angles & Follow-Up',
    badge: 'Automated',
    description:
      'Crafts tailored angles around your projects and handles polite follow-ups while pausing immediately on replies.',
  },
  {
    id: 'early-access',
    title: 'Global Expansion Early Access',
    badge: '8 Countries Next',
    description:
      'Priority onboarding as South Korea, Italy, Ireland, Turkey, Germany, Japan, Hungary, and UK go live.',
  },
];

export interface ScholarshipRegion {
  id: string;
  code: string;
  country: string;
  program: string;
  status: 'active' | 'in_progress' | 'coming_soon';
  statusLabel: string;
  contactValue: string;
}

export const SCHOLARSHIP_REGIONS: ScholarshipRegion[] = [
  {
    id: 'china',
    code: 'CN',
    country: 'China',
    program: 'CSC Scholarship',
    status: 'active',
    statusLabel: 'Active',
    contactValue: 'All CSC Universities Across China (Default)',
  },
  {
    id: 'south-korea',
    code: 'KR',
    country: 'South Korea',
    program: 'GKS Scholarship',
    status: 'in_progress',
    statusLabel: 'In Progress',
    contactValue: 'South Korea (GKS, In Progress Early Access)',
  },
  {
    id: 'italy',
    code: 'IT',
    country: 'Italy',
    program: 'DSU & Italian Gov.',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Italy (DSU & Italian Gov., Coming Soon Early Access)',
  },
  {
    id: 'ireland',
    code: 'IE',
    country: 'Ireland',
    program: 'GOI-IES',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Ireland (GOI-IES, Coming Soon Early Access)',
  },
  {
    id: 'turkey',
    code: 'TR',
    country: 'Turkey',
    program: 'Türkiye Bursları',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Turkey (Türkiye Bursları, Coming Soon Early Access)',
  },
  {
    id: 'germany',
    code: 'DE',
    country: 'Germany',
    program: 'DAAD',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Germany (DAAD, Coming Soon Early Access)',
  },
  {
    id: 'japan',
    code: 'JP',
    country: 'Japan',
    program: 'MEXT',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Japan (MEXT, Coming Soon Early Access)',
  },
  {
    id: 'hungary',
    code: 'HU',
    country: 'Hungary',
    program: 'Stipendium Hungaricum',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'Hungary (Stipendium Hungaricum, Coming Soon Early Access)',
  },
  {
    id: 'uk',
    code: 'UK',
    country: 'United Kingdom',
    program: 'Commonwealth & Chevening',
    status: 'coming_soon',
    statusLabel: 'Coming Soon',
    contactValue: 'United Kingdom (Commonwealth & Chevening, Coming Soon Early Access)',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Does Scholar Scout only target specific Chinese cities?',
    a: 'No. Scholar Scout covers CSC-eligible universities across all of China. Filtering by province, city, or tier is completely optional.',
  },
  {
    q: 'Why does an Acceptance Letter matter for CSC?',
    a: 'A pre-acceptance letter from a supervisor shows the scholarship committee that a professor wants you in their lab, strengthening your application.',
  },
  {
    q: 'What do I need to share to get started?',
    a: 'Only your academic CV, your research focus or target degree, and your preferred university scope. We handle the rest.',
  },
  {
    q: 'How is this different from generic bulk emails?',
    a: 'Every email is written individually around the professor’s own work and your matching strengths, never copy-pasted.',
  },
  {
    q: 'Which other countries are coming soon?',
    a: 'South Korea is currently in progress, followed by Italy, Ireland, Turkey, Germany, Japan, Hungary, and the United Kingdom.',
  },
  {
    q: 'What happens once a professor replies?',
    a: 'Replied threads are protected immediately so no automated follow-up is ever sent after a supervisor responds.',
  },
];
