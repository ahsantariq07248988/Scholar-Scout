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
    title: 'All-China University Discovery & Smart Filters',
    subtitle: 'Every CSC-eligible university across China, filterable to your goals',
    description:
      'Scholar Scout searches universities across all provinces in China, not just one or two cities. Whenever you want to narrow things down, you can filter by university tier (C9, Double First-Class, Tier-1, Tier-2), province, or academic department.',
    highlights: [
      'Covers 158+ Chinese universities with expandable rosters across every province',
      'Optional filters by province, university tier, or your exact discipline',
      'Locates official university department pages and faculty directories automatically',
    ],
    statLabel: 'Geographic Scope',
    statValue: 'All of China',
  },
  {
    id: 2,
    stepNumber: 'Step 02',
    title: 'Faculty Extraction & Hidden Image Email Rescue',
    subtitle: 'Finds supervisor contacts even when masked inside images',
    description:
      'Extracts professor names, titles, and academic profiles across department directories. When Chinese university websites display faculty email addresses inside PNG images instead of text, Scholar Scout rescues them automatically.',
    highlights: [
      '2,978+ supervisor profiles extracted cleanly in live operation',
      'Dedicated rescue pipeline extracts emails hidden inside faculty page images',
      'Verifies email readiness before moving any professor into outreach',
    ],
    statLabel: 'Profiles Extracted',
    statValue: '2,978+',
  },
  {
    id: 3,
    stepNumber: 'Step 03',
    title: 'Research Profile Alignment Check',
    subtitle: 'Only reaches out to professors who match your field',
    description:
      'Compares your CV and research background against each supervisor’s work using semantic similarity (threshold 0.50 and above), ensuring you only contact labs genuinely aligned with your expertise.',
    highlights: [
      'Scores supervisor compatibility objectively before any email is drafted',
      'Surfaces top matches reaching 82% to 85%+ research similarity',
      'Protects your daily sending quota from irrelevant departments',
    ],
    statLabel: 'Match Threshold',
    statValue: '0.50+ Fit',
  },
  {
    id: 4,
    stepNumber: 'Step 04',
    title: 'Recent 2024–2026 Literature Reading',
    subtitle: 'Reads each professor’s latest OpenAlex papers before writing',
    description:
      'Pulls each matched professor’s 2024–2026 research papers and abstracts from OpenAlex, identifying concrete connections between their current lab projects and your skills.',
    highlights: [
      'Retrieves verified recent publications and abstracts automatically',
      'Builds a clear research synergy paragraph linking your background to their papers',
      'Lets you inspect the cited papers side-by-side with the draft',
    ],
    statLabel: 'Paper Window',
    statValue: '2024 – 2026',
  },
  {
    id: 5,
    stepNumber: 'Step 05',
    title: 'Individualized Letters & Department Safety Cap',
    subtitle: 'Every email is written uniquely, never copy-pasted',
    description:
      'Writes an individualized subject line and email body referencing the professor’s own work, attaches your two-page academic CV, verifies surname salutations, and caps outreach at three professors per department.',
    highlights: [
      'Every professor receives an original, paper-grounded letter',
      'Enforces a strict maximum of 3 professors per department to avoid spamming',
      'Includes instant surname check and multiple pitch angles per applicant',
    ],
    statLabel: 'Department Limit',
    statValue: 'Max 3 / Dept',
  },
  {
    id: 6,
    stepNumber: 'Step 06',
    title: 'China Morning Delivery & Automatic Follow-Up',
    subtitle: 'Sends while you sleep and pauses instantly when a professor replies',
    description:
      'Connects up to five Gmail accounts with safe natural delays during China’s morning office hours (08:00–13:30 CST / 05:00–10:30 PKT). Automatically monitors replies so follow-ups stop the moment a supervisor writes back.',
    highlights: [
      'Up to 70 targeted emails per day across 5 Gmail sender accounts',
      'Evening auto-refill keeps tomorrow’s morning queue ready overnight',
      'Sends one polite follow-up after 7 days only if no reply has arrived',
    ],
    statLabel: 'Daily Capacity',
    statValue: '70 / Day',
  },
];

export const FUNNEL_METRICS = [
  { label: 'Matched Supervisors', value: 103, sub: 'Verified research fit' },
  { label: 'Ready in Queue', value: 110, sub: 'Approved for morning send' },
  { label: 'Held by Dept Cap', value: 635, sub: 'Max 3 per department rule' },
  { label: 'Image Emails Rescued', value: 1530, sub: 'Recovered from PNGs' },
  { label: 'Emails Delivered', value: 229, sub: 'Tracked for 7-day reply' },
  { label: 'Followed Up', value: 4, sub: 'Day-7 same-thread note' },
  { label: 'Professor Replies', value: 4, sub: 'Protected from follow-up' },
];

export interface DraftSample {
  id: string;
  university: string;
  regionLabel: string;
  tier: string;
  agencyCode: string;
  department: string;
  professorFull: string;
  surnameGreeting: string;
  swappedGreeting: string;
  email: string;
  cosine: string;
  senderAccount: string;
  researchSummary: string;
  synergyBridge: string;
  papers: { year: number; title: string; venue: string }[];
  angles: {
    name: string;
    subject: string;
    wordCount: number;
    body: string;
  }[];
  followUpPreview: string;
}

export const DRAFT_SAMPLES: DraftSample[] = [
  {
    id: 'zhao',
    university: 'Wuhan University of Technology',
    regionLabel: 'Hubei Province (Optional Filter)',
    tier: 'Tier 1 University',
    agencyCode: 'CSC Agency 10497',
    department: 'Vehicle & Energy Engineering',
    professorFull: 'Prof. Dongqi Zhao',
    surnameGreeting: 'Dear Prof. Zhao,',
    swappedGreeting: 'Dear Prof. Dongqi,',
    email: 'dongqi_zhao@whut.edu.cn',
    cosine: '0.843',
    senderAccount: 'Sender Account 1 (Gmail OAuth)',
    researchSummary:
      'Specializes in energy storage systems, battery management, and electrochemical modeling, focusing on the safety and longevity of lithium-ion battery systems.',
    synergyBridge:
      'Your research on physics-informed neural operators for fast-charging control and operando XRD inversion directly complements the professor’s work on electrochemical modeling and battery health monitoring.',
    papers: [
      {
        year: 2026,
        title:
          'A Spatiotemporal Coupled Prediction Method for Multi-Energy Flows in Transportation Hubs Based on H3 Grid Representation and Heterogeneous Graph Attention-Transformer Networks',
        venue: 'Artificial Intelligence & Emerging Technologies, 2026',
      },
      {
        year: 2026,
        title:
          'Hybrid Health Indicator Based Fusion Ahead Degradation Prediction for Proton Exchange Membrane Fuel Cell',
        venue: 'Artificial Intelligence & Emerging Technologies, 2026',
      },
    ],
    angles: [
      {
        name: 'Angle 2: Battery Digital Twins & Fast-Charging',
        subject: 'Prospective PhD Applicant (2027 CSC Scholarship): Battery Digital Twins and Fast-Charging Control',
        wordCount: 222,
        body: `I have been following your recent work on electrochemical modeling and health status monitoring for energy storage systems. Your research on robust parameter identification for SOFCs and multi-energy flow prediction is highly impressive, particularly in how you address complex nonlinear coupling in energy systems.

My recent work utilizes a mass-conserving Fourier Neural Operator to achieve massive speedups over traditional DFN models, enabling real-time barrier-riding NMPC that reduces charging time by 21.7% while preventing lithium plating, alongside a Virtual Operando XRD framework for monitoring lattice strain.

I am eager to contribute these computational and experimental capabilities to your group as a 2027 CSC Scholarship PhD candidate. Please find my 2-page Academic CV attached for your review.`,
      },
      {
        name: 'Angle 1: Multi-Energy AI & Fuel Cells',
        subject: 'Prospective 2027 CSC PhD Candidate: Physics-Informed AI for Energy Storage & Degradation Modeling',
        wordCount: 208,
        body: `Your 2026 work on spatiotemporal multi-energy flow prediction and hybrid health indicator fusion for PEMFC degradation closely aligns with my computational modeling background.

Combining physics-informed neural operators with experimental characterization allows accurate real-time diagnostics under complex operating constraints. I would be honored to discuss potential doctoral supervision under the 2027 Chinese Government Scholarship (CSC) in your laboratory.

My 2-page CV and research portfolio are attached for your consideration, and I would gladly join a brief interview at your convenience.`,
      },
    ],
    followUpPreview:
      'Dear Prof. Zhao, I hope this message finds you well. I wanted to kindly follow up on my note below regarding prospective 2027 CSC PhD supervision in battery modeling and energy storage systems. Please let me know if your group has availability for an initial discussion. Best regards.',
  },
  {
    id: 'ma',
    university: 'Nanjing University',
    regionLabel: 'Jiangsu Province (Optional Filter)',
    tier: 'C9 League University',
    agencyCode: 'CSC Agency 10284',
    department: 'Chemistry & Materials Science',
    professorFull: 'Prof. Jing Ma',
    surnameGreeting: 'Dear Prof. Ma,',
    swappedGreeting: 'Dear Prof. Jing,',
    email: 'majing@nju.edu.cn',
    cosine: '0.822',
    senderAccount: 'Sender Account 2 (Gmail OAuth)',
    researchSummary:
      'Focuses on computational materials science, AI for science, and energy materials using multi-scale modeling for energy storage and conversion applications.',
    synergyBridge:
      'Multi-scale computational modeling combined with AI-accelerated materials discovery directly bridges your research profile with Prof. Ma’s computational materials group.',
    papers: [
      {
        year: 2026,
        title:
          'Multiscale Interface Engineering in Polyvinylidene Fluoride/Polyurethane Metafabric toward Compatible Modulation for Radar Stealth and Infrared Camouflage',
        venue: 'ACS Applied Materials & Interfaces, 2026 (Cited 8)',
      },
      {
        year: 2026,
        title:
          'Tremella-Inspired Wrinkled 1T-MoS2@BN for Efficient Thermal Management and Microwave Absorption',
        venue: 'Advanced Functional Materials, 2026 (Cited 5)',
      },
    ],
    angles: [
      {
        name: 'Angle 3: Physics-Informed Neural Operators',
        subject: 'Prospective PhD Applicant (2027 CSC): Physics-Informed Neural Operators for Materials Chemistry',
        wordCount: 205,
        body: `I have been closely reading your group’s 2026 publications on multiscale interface engineering and 1T-MoS2@BN architectures for thermal management and functional materials design.

My background bridges experimental characterization with physics-informed AI and multiscale modeling for energy conversion and functional materials. I am eager to apply these skills to your research group as a 2027 CSC PhD candidate.

Please find my 2-page academic CV attached for your review. Thank you very much for your time and consideration.`,
      },
      {
        name: 'Angle 4: Multiscale Energy Materials',
        subject: '2027 CSC Scholarship PhD Inquiry: AI-Accelerated Multiscale Modeling of Functional Materials',
        wordCount: 196,
        body: `Your computational and multiscale work on functional interfaces and energy conversion materials at Nanjing University strongly resonates with my research direction.

I would welcome the opportunity to contribute physics-informed machine learning and experimental analysis workflows to your ongoing projects under the 2027 CSC Scholarship program.

My academic CV is attached, and I would be grateful for a chance to interview with your team.`,
      },
    ],
    followUpPreview:
      'Dear Prof. Ma, following up briefly on my earlier email regarding 2027 CSC PhD opportunities in computational materials science and AI-assisted modeling. I would be grateful for any feedback or an interview slot when convenient. Warm regards.',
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
      'Reach eligible universities across all of China, or apply filters for specific provinces, cities, C9 League, Tier-1/Tier-2, or your personal university shortlist.',
  },
  {
    id: 'field-adaptation',
    title: 'Adapted to Any Research Major',
    badge: 'All Disciplines',
    description:
      'Works for Computer Science, Chemistry, Mechanical, Electrical, Civil, Medical, Biotech, Economics, Agriculture, and every CSC scholarship discipline.',
  },
  {
    id: 'degree-level',
    title: 'PhD, Master’s or Postdoc Focus',
    badge: 'Degree Tailored',
    description:
      'Tailors academic tone, CV attachment structure, and outreach pitch angles to match Master’s, PhD, or Postdoc supervision requirements.',
  },
  {
    id: 'sender-scaling',
    title: 'Multi-Gmail Account Capacity',
    badge: '1 to 5+ Accounts',
    description:
      'Connects your own Gmail accounts cleanly with safe per-inbox daily limits and natural spacing so deliverability stays high.',
  },
  {
    id: 'png-rescue',
    title: 'Hidden Image Email Rescue',
    badge: 'University Portals',
    description:
      'Recovers faculty email addresses when Chinese university sites display them inside PNG images instead of plain text.',
  },
  {
    id: 'pitch-cv',
    title: 'Custom Pitch Angles & Follow-Up Rules',
    badge: 'Automated Follow-Up',
    description:
      'Writes multiple personalized pitch angles around your papers or projects, sends one Day-7 follow-up, and stops immediately when a professor replies.',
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
    q: 'Does Scholar Scout only target certain Chinese cities or universities?',
    a: 'No. Scholar Scout covers CSC-eligible universities across all of China. Filtering by province, city, university tier, or specific departments is simply an optional filter you control.',
  },
  {
    q: 'Why does an Acceptance Letter matter so much for the CSC Scholarship?',
    a: 'Securing an official pre-acceptance letter from a Chinese supervisor shows the scholarship committee that a professor wants you in their lab, significantly strengthening your application.',
  },
  {
    q: 'What do I actually need to provide to get started?',
    a: 'You only share your sender email account(s), your academic CV, and your research background or interests. Scholar Scout handles university discovery, faculty extraction, paper reading, email drafting, and timed sending.',
  },
  {
    q: 'How are the emails different from mass templates?',
    a: 'Each letter is written uniquely for that professor using their recent 2024–2026 research papers from OpenAlex and your matching skills, never copy-pasted, with a strict cap of three professors per department.',
  },
  {
    q: 'What happens when a professor hides their email as an image on a Chinese website?',
    a: 'Many university pages render email addresses inside PNG images to block basic scrapers. Scholar Scout detects those profiles and rescues their addresses automatically.',
  },
  {
    q: 'When are emails sent, and what happens if a professor replies?',
    a: 'Emails go out automatically during China morning hours (08:00–13:30 CST / 05:00–10:30 PKT) while you rest. Once a professor replies, their thread is immediately protected so no follow-up is sent.',
  },
];
