import type {
  AnnouncementItem,
  CommitteeItem,
  FaqItem,
  ScheduleSession,
  SecretariatMember,
  SiteSettings,
  SponsorItem,
} from '@/types';

export const BRAND_ASSETS = {
  crestUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDP7EZpdEpKpYOkOuXULZ7JaFmpyQ9m4bIK5xVKlBMPFidXBHMecoNFxTg-BWVORwOvWcV3LtXZSNHEfzr9qbYvQ8dy39gbnVedHjTPvtD1RRCn_mhIbW9AGIh0AI9-vbUoqopmMoYjkJ9pzCq8yfKOQUT5dRvG4ISjgSriJrymBRxgOV0ynIjThkmgjkIR3diWIlDd8z7zLu-qvqRxy_MbzQkhDW7fVuakpfUGgd3h-JiC2CNr3IY600I',
  // Keep photo assets in the repository so local development does not rely on expiring image URLs.
  heroHallUrl: '/images/assembly-hall.jpg',
  aboutDossierUrl: '/images/diplomatic-gavel.jpg',
  aboutMandateUrl: '/images/delegate-roundtable.jpg',
} as const;

export const SEED_SITE_SETTINGS: SiteSettings = {
  id: 'seed-settings-1',
  festName: 'SRMMUN',
  editionLabel: 'Inaugural Edition • [Year Placeholder]',
  tagline: 'Where Diplomacy Meets Ideas.',
  datesLabel: '[Conference Dates Placeholder]',
  eventDateIso: '2027-02-20T03:30:00.000Z', // 09:00 IST placeholder for countdown
  venue: '[Venue Placeholder]',
  hostInstitution: 'SRMIST Delhi-NCR',
  campusAddress:
    '[Campus Address Placeholder], SRM Institute of Science and Technology, Delhi-NCR Campus, Modinagar, Ghaziabad.',
  registrationOpen: true,
  contactEmail: '[secretariat@srmmun.example]',
  contactPhone: '[contact-phone-placeholder]',
  socialLinks: {
    instagram: '#',
    linkedin: '#',
  },
};

export const SEED_COMMITTEES: CommitteeItem[] = [
  {
    id: 'unsc',
    title: 'United Nations Security Council (UNSC)',
    slug: 'unsc',
    shortDescription:
      'Premier UN body tasked with maintaining international peace and security across multipolar corridors.',
    category: 'UN',
    categoryLabel: 'UN Organ',
    delegationFormat: 'Double / Single Delegate',
    agenda:
      '[Agenda Placeholder: Maritime Security & Critical Infrastructure Resilience in Multipolar Corridors]',
    rulesOfProcedure: 'UNA-USA Standard',
    executiveBoard: '[Chair Placeholder]',
    backgroundGuideLabel: '[Background Guide Link Placeholder]',
    bannerImageUrl: '/images/parliament-session.jpg',
    feePaise: null,
    capacity: 30,
    remainingSpots: 18,
    registrationOpen: true,
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: 'ungadisec',
    title: 'UNGA DISEC — Disarmament & International Security',
    slug: 'unga-disec',
    shortDescription:
      'First Committee of the General Assembly addressing global disarmament and defense treaties.',
    category: 'UN',
    categoryLabel: 'UN General Assembly',
    delegationFormat: 'First Committee',
    agenda:
      '[Agenda Placeholder: Governance of Autonomous Defense Systems & Non-Proliferation Treaties]',
    rulesOfProcedure: 'UNA-USA Standard',
    executiveBoard: '[Chair Placeholder]',
    backgroundGuideLabel: '[Background Guide Link Placeholder]',
    bannerImageUrl: '/images/parliament-chamber.jpg',
    feePaise: null,
    capacity: 65,
    remainingSpots: 42,
    registrationOpen: true,
    isFeatured: true,
    displayOrder: 2,
  },
  {
    id: 'crisis',
    title: 'Joint Crisis Cabinet (JCC)',
    slug: 'joint-crisis-cabinet',
    shortDescription:
      'Fast-paced continuous crisis simulation driven by real-time diplomatic directives and covert portfolios.',
    category: 'CRISIS',
    categoryLabel: 'Specialized',
    delegationFormat: 'Continuous Crisis',
    agenda:
      '[Agenda Placeholder: Real-Time Diplomatic Directives & Escalation Management Simulation]',
    rulesOfProcedure: 'Continuous Crisis',
    executiveBoard: '[Chair Placeholder]',
    backgroundGuideLabel: '[Background Guide Link Placeholder]',
    bannerImageUrl: '/images/delegate-roundtable.jpg',
    feePaise: null,
    capacity: 24,
    remainingSpots: 12,
    registrationOpen: true,
    isFeatured: true,
    displayOrder: 3,
  },
  {
    id: 'aippm',
    title: 'All India Political Parties Meet (AIPPM)',
    slug: 'aippm',
    shortDescription:
      'National parliamentary assembly debating Indian constitutional policy and public governance.',
    category: 'NATIONAL',
    categoryLabel: 'National Committee',
    delegationFormat: 'Parliamentary',
    agenda:
      '[Agenda Placeholder: National Constitutional Framework & Digital Public Infrastructure Policy]',
    rulesOfProcedure: 'Indian Parliamentary',
    executiveBoard: '[Chair Placeholder]',
    backgroundGuideLabel: '[Background Guide Link Placeholder]',
    bannerImageUrl: '/images/parliament-chamber.jpg',
    feePaise: null,
    capacity: 50,
    remainingSpots: 28,
    registrationOpen: true,
    isFeatured: true,
    displayOrder: 4,
  },
];

export const SEED_CONFERENCE_PILLARS = [
  {
    eyebrow: 'Pillar I',
    title: '[Councils & Agendas Placeholder]',
    description:
      'Structured United Nations organs and regional blocs with curated background guides.',
    metaLabel: 'Format',
    metaValue: 'Individual Delegate',
  },
  {
    eyebrow: 'Pillar II',
    title: '[Executive Board Placeholder]',
    description:
      'Experienced chairpersons guiding substantive debate, drafting, and formal evaluation.',
    metaLabel: 'Duration',
    metaValue: '[Days Placeholder]',
  },
  {
    eyebrow: 'Pillar III',
    title: '[Diplomatic Recognition Placeholder]',
    description:
      'Official delegate credentials, verified check-in, and formal conference citations.',
    metaLabel: 'Venue',
    metaValue: 'SRMIST Delhi-NCR',
  },
] as const;

export const SEED_JOURNEY_STEPS = [
  {
    step: 'Step 01',
    title: 'Explore Committees',
    description:
      'Compare committee mandates, agendas, and delegate details before choosing your council.',
  },
  {
    step: 'Step 02',
    title: 'Register as a Delegate',
    description:
      'Choose your SRM or Non-SRM track and submit your delegate information.',
  },
  {
    step: 'Step 03',
    title: 'Verify Your Email',
    description:
      'Confirm your email address with the one-time verification code.',
  },
  {
    step: 'Step 04',
    title: 'Complete Your Registration',
    description:
      'Complete fee settlement to confirm your place at the conference.',
  },
  {
    step: 'Step 05',
    title: 'Take Your Place at the Table',
    description:
      'Return to your dashboard for your confirmed schedule and delegate pass.',
  },
] as const;

export const SEED_SCHEDULE_SESSIONS: ScheduleSession[] = [
  {
    id: 'd1-1',
    dayNumber: 1,
    timeRange: '08:00 — 09:00 IST',
    title: 'Delegate QR Check-In & Kit Collection',
    venue: '[Main Foyer]',
    description:
      'Single-use opaque QR pass verification at Gate A, delegate placard pickup, and badge issuance.',
  },
  {
    id: 'd1-2',
    dayNumber: 1,
    timeRange: '09:00 — 10:00 IST • Featured',
    title: 'Opening Ceremony & Gavel Handover',
    venue: '[Main Auditorium]',
    description:
      'Secretariat welcome address, keynote remarks, and formal declaration of the inaugural session.',
    isFeatured: true,
  },
  {
    id: 'd1-3',
    dayNumber: 1,
    timeRange: '10:00 — 10:30 IST',
    title: 'Morning Refreshments & Chamber Dispersal',
    venue: '[Dining Pavilion]',
    description: 'Tea, coffee, and guided escort to assigned committee chambers.',
  },
  {
    id: 'd1-4',
    dayNumber: 1,
    timeRange: '10:30 — 13:00 IST',
    title: 'Committee Session I — Roll Call & Agenda Setting',
    venue: '[Committee Chambers]',
    description:
      "Opening General Speakers' List and initial moderated caucus motions across all councils.",
  },
  {
    id: 'd1-5',
    dayNumber: 1,
    timeRange: '13:00 — 14:00 IST',
    title: 'Delegate Lunch Recess',
    venue: '[Dining Pavilion]',
    description: 'Seated lunch service and informal bilateral bloc discussions.',
  },
  {
    id: 'd1-6',
    dayNumber: 1,
    timeRange: '14:00 — 16:30 IST',
    title: 'Committee Session II — Working Paper Drafting',
    venue: '[Committee Chambers]',
    description:
      'Unmoderated bloc formation, policy synthesis, and Executive Board directive briefings.',
  },
  {
    id: 'd1-7',
    dayNumber: 1,
    timeRange: '16:30 — 17:00 IST',
    title: 'High Tea & Diplomatic Networking',
    venue: '[Courtyard Lounge]',
    description:
      'Evening refreshments with Executive Board members and Faculty Advisors.',
  },
  {
    id: 'd1-8',
    dayNumber: 1,
    timeRange: '17:00 — 18:30 IST • Day End',
    title: 'Evening Social & Day 01 Adjournment',
    venue: '[Main Lawn]',
    description:
      'Acoustic delegate social, transport coordination, and Day 01 close of proceedings.',
    isDayEnd: true,
  },
  {
    id: 'd2-1',
    dayNumber: 2,
    timeRange: '08:30 — 09:00 IST',
    title: 'Day 02 Check-In & Morning Briefing',
    venue: '[Committee Chambers]',
    description:
      'Delegate attendance roll call, morning tea, and crisis update distribution.',
  },
  {
    id: 'd2-2',
    dayNumber: 2,
    timeRange: '09:00 — 12:30 IST',
    title: 'Committee Session III — Draft Resolutions & Amendments',
    venue: '[Committee Chambers]',
    description:
      'Formal introduction of draft resolutions, friendly/unfriendly amendments, and crisis directives.',
  },
  {
    id: 'd2-3',
    dayNumber: 2,
    timeRange: '12:30 — 13:30 IST',
    title: 'Delegate Lunch Recess',
    venue: '[Dining Pavilion]',
    description:
      'Midday lunch break and final resolution lobbying prior to voting procedure.',
  },
  {
    id: 'd2-4',
    dayNumber: 2,
    timeRange: '13:30 — 16:00 IST',
    title: 'Committee Session IV — Formal Voting Procedure',
    venue: '[Committee Chambers]',
    description:
      'Roll-call voting on final resolutions and formal adjournment of committee debate.',
  },
  {
    id: 'd2-5',
    dayNumber: 2,
    timeRange: '16:00 — 16:30 IST',
    title: 'High Tea & Executive Board Deliberations',
    venue: '[Courtyard Lounge]',
    description:
      'Refreshments while the Executive Board finalizes awards and citations.',
  },
  {
    id: 'd2-6',
    dayNumber: 2,
    timeRange: '16:30 — 18:30 IST • Featured',
    title: 'Closing Plenary & Diplomatic Awards',
    venue: '[Main Auditorium]',
    description:
      'Valedictory address, Best Delegate & High Commendation citations, and closing gavel.',
    isFeatured: true,
  },
  {
    id: 'd2-7',
    dayNumber: 2,
    timeRange: '18:30 — 19:00 IST • Day End',
    title: 'Certificate Distribution & Conference Dispersal',
    venue: '[Main Foyer]',
    description:
      'Collection of participation certificates, group photographs, and safe campus dispersal.',
    isDayEnd: true,
  },
];

export const SEED_SECRETARIAT: SecretariatMember[] = [
  {
    id: 'sg',
    role: 'Secretary-General',
    name: '[Secretary-General Name]',
    affiliation: 'SRMIST Delhi-NCR',
    responsibilities:
      'Conference oversight, Executive Board appointments, and institutional representation.',
  },
  {
    id: 'dg',
    role: 'Director-General',
    name: '[Director-General Name]',
    affiliation: 'SRMIST Delhi-NCR',
    responsibilities:
      'Delegate affairs, registration verification, and campus operations.',
  },
  {
    id: 'usg-da',
    role: 'USG Delegate Affairs',
    name: '[USG Delegate Affairs Name]',
    affiliation: 'Registrations & Allocations',
    responsibilities:
      'Council allotments, background guides, and delegate support desk.',
  },
  {
    id: 'usg-cs',
    role: 'USG Conference Services',
    name: '[USG Conference Services Name]',
    affiliation: 'Logistics & Hospitality',
    responsibilities:
      'Chamber readiness, delegate check-in operations, and hospitality.',
  },
];

export const SEED_SPONSORS: SponsorItem[] = [
  {
    id: 'host-srm',
    name: 'SRMIST Delhi-NCR',
    tier: 'TITLE',
    tierLabel: 'Host Institution',
    logoUrl: BRAND_ASSETS.crestUrl,
    description: 'Host institution and academic patron of SRMMUN.',
  },
  {
    id: 'title-slot',
    name: '[Title Sponsor Placeholder]',
    tier: 'TITLE',
    tierLabel: 'Title Partner Slot',
    statusLabel: 'Open',
    description: 'Headline institutional or corporate alliance slot.',
  },
  {
    id: 'knowledge-slot',
    name: '[Knowledge Partner Placeholder]',
    tier: 'ASSOCIATE',
    tierLabel: 'Knowledge Partner',
  },
  {
    id: 'hospitality-slot',
    name: '[Hospitality Partner Placeholder]',
    tier: 'ASSOCIATE',
    tierLabel: 'Hospitality Partner',
  },
  {
    id: 'media-slot',
    name: '[Media Partner Placeholder]',
    tier: 'ASSOCIATE',
    tierLabel: 'Media Partner',
  },
];

export const SEED_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does SRM vs. Non-SRM registration verification work?',
    answer:
      'SRMIST delegates enter their campus registration number. Delegates from other institutions enter their college name; no College ID upload is required.',
  },
  {
    id: 'faq-2',
    question: 'Why is Email OTP mandatory before Razorpay payment?',
    answer:
      'Your verified email links your registration, payment receipt, and opaque QR Entry Pass to the passwordless Delegate Portal so you can log back in anytime via Email OTP.',
  },
  {
    id: 'faq-3',
    question: 'What is the dress code and check-in requirement?',
    answer:
      'Western Business Formal or Indian Formal attire is required across all committee sessions. Present your single-use opaque QR Entry Pass at Gate A starting 08:00 IST on Day 01.',
  },
  {
    id: 'faq-4',
    question: 'Are double delegations or team registrations supported?',
    answer:
      'Each delegate registers individually with their own verified email identity and receives a unique opaque QR entry pass.',
  },
  {
    id: 'faq-5',
    question: 'What is the cancellation and refund policy?',
    answer:
      '[Refund Policy Placeholder — To be confirmed by the Organizing Committee and Finance Team prior to live Razorpay settlement.]',
  },
];

export const SEED_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Delegate Registration & Email OTP Portal',
    content:
      'Individual delegate applications will open with SRM and Non-SRM institutional verification prior to Razorpay checkout.',
    publishedAt: '2026-12-06T09:00:00.000Z',
  },
];
