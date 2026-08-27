import { StepItem, StudentService } from '@/types';

export const servicesHeroData = {
  eyebrow: 'SUPPORT AT EVERY IMPORTANT STAGE',
  title: 'Study Abroad Services Designed to Make the Process Clearer',
  body: 'From course selection to departure, we provide step-by-step guidance to help you navigate admissions, visa documentation, housing, and pre-departure preparation with confidence.',
  cta: { label: 'Discuss Your Study Plan', href: '/contact-us#student-enquiry' },
};

export const allStudentServices: StudentService[] = [
  {
    id: 'counselling',
    number: 1,
    title: 'Study abroad counselling and profile assessment',
    body: 'We assess your qualifications, career interests, budget, and destination preferences to identify realistic study pathways.',
    supportIncludes: [
      'Initial profile review',
      'Goal clarification',
      'Course-area discussion',
      'Destination comparison',
      'Intake planning',
      'Next-step checklist',
    ],
  },
  {
    id: 'course-selection',
    number: 2,
    title: 'Course and institution selection',
    body: 'Compare programmes and universities based on academic fit, curriculum structure, entry prerequisites, and estimated costs.',
    supportIncludes: [
      'Course shortlisting',
      'Pathway comparison',
      'Entry-requirement review',
      'Institution application planning',
      'Progression route clarity',
    ],
  },
  {
    id: 'admission-support',
    number: 3,
    title: 'Admission application support',
    body: 'Ensure complete and well-structured applications, helping you coordinate required transcripts, statements, and forms.',
    supportIncludes: [
      'Application checklists',
      'Academic document review',
      'Form guidance',
      'Statement coordination',
      'Status tracking support',
    ],
    disclaimer: 'Final admission decisions are made solely by the educational institution.',
  },
  {
    id: 'visa-guidance',
    number: 4,
    title: 'Student visa guidance',
    body: 'Navigate student visa requirements with structured checklists and accurate document preparation for official submission.',
    supportIncludes: [
      'Requirements checklist',
      'Document organisation',
      'Form filling guidance',
      'Timeline planning',
      'Pre-submission review',
      'Document verification',
    ],
    disclaimer: 'Gateway Edutech SEA does not issue visas and cannot guarantee approval. Visa decisions are made only by the relevant government authority.',
  },
  {
    id: 'scholarship-guidance',
    number: 5,
    title: 'Scholarship and financial-aid guidance',
    body: 'Identify relevant university scholarships, merit grants, and financial aid options aligned with your profile.',
    supportIncludes: [
      'Opportunity identification',
      'Eligibility assessment',
      'Document checklists',
      'Deadline management',
      'Submission guidance',
    ],
    disclaimer: 'Scholarship availability and award decisions are controlled by the scholarship provider or institution.',
  },
  {
    id: 'accommodation',
    number: 6,
    title: 'Student accommodation support',
    body: 'Evaluate on-campus residences, private student housing, and homestays based on location, budget, and contract terms.',
    commonOptions: [
      'Institution-managed residences',
      'Private student accommodation',
      'Homestays',
      'Shared student apartments',
      'Private off-campus housing',
    ],
    disclaimer: 'Students should carefully review rental contracts, deposits, commute times, and safety before confirming accommodation.',
  },
  {
    id: 'immersion',
    number: 7,
    title: 'Singapore immersion programmes',
    body: 'Customised study immersion programmes for schools and student groups in Singapore, combining academic sessions with cultural exploration. Seasonal options include AI & ML youth tracks delivered by NUS SCALE.',
    featuredSeasonal: {
      summer: {
        title: 'Summer Program',
        desc: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
      },
      winter: {
        title: 'Winter Program',
        desc: 'Artificial Intelligence and Machine Learning Fundamentals',
      },
      academicExposure: 'Academic sessions delivered by faculty or industry professionals, complemented by campus visits, workshops, or industry seminars.',
      culturalImmersion: 'Guided educational visits exploring Singapore’s multicultural heritage, landmarks, and urban innovation.',
    },
    disclaimer: 'All visits, speakers, and activities are subject to availability, permissions, and the agreed programme package.',
  },
  {
    id: 'pre-departure',
    number: 8,
    title: 'Pre-departure orientation',
    body: 'Practical briefings on international travel, airport arrival, local transport, accommodation check-in, and student life abroad.',
    topics: [
      'Travel checklist',
      'Essential documents',
      'Arrival & transit',
      'Housing check-in',
      'Local transport',
      'SIM & banking',
      'Living budget',
      'Academic expectations',
      'Safety & health',
      'Cultural adjustment',
    ],
  },
  {
    id: 'progression-pathways',
    number: 9,
    title: 'Academic progression pathways',
    body: 'Guidance for students in Singapore or elsewhere seeking degree progression, credit transfers, or transitions to new study destinations.',
    supportIncludes: [
      'Transcript & credit review',
      'Progression pathway mapping',
      'Higher qualification comparison',
      'Cross-destination transfer advice',
      'Intake synchronisation',
    ],
  },
];

export const sevenStepProcessData: StepItem[] = [
  {
    number: 1,
    title: 'Initial Consultation',
    description: 'Review your academic background, career goals, and budget.',
  },
  {
    number: 2,
    title: 'Course & Country Research',
    description: 'Identify and compare matching programmes and destinations.',
  },
  {
    number: 3,
    title: 'Shortlisting & Planning',
    description: 'Select target institutions and establish application timelines.',
  },
  {
    number: 4,
    title: 'Application Preparation',
    description: 'Coordinate transcripts, statements, and submission requirements.',
  },
  {
    number: 5,
    title: 'Offer Review',
    description: 'Evaluate university offers, conditions, and acceptance steps.',
  },
  {
    number: 6,
    title: 'Visa & Financial Planning',
    description: 'Organise visa documentation and financial proof in line with regulations.',
  },
  {
    number: 7,
    title: 'Accommodation & Departure',
    description: 'Finalise student housing, travel arrangements, and pre-departure orientation.',
  },
];

export const firstConsultationChecklist = {
  heading: 'What to prepare for your first consultation',
  points: [
    'Passport copy (if available)',
    'Latest academic transcripts and certificates',
    'English proficiency test scores (IELTS/TOEFL/PTE, if taken)',
    'Updated CV or work history (for postgraduate programmes)',
    'Preferred study discipline, countries, and intake year',
    'Estimated education budget',
    'Any previous visa application history (if applicable)',
  ],
};

export const servicesFinalCtaData = {
  heading: 'Get a clear checklist for your next step.',
  body: 'Connect with our Singapore advisors to discuss your study plan and receive a personalised application roadmap.',
  cta: { label: 'Request a Consultation', href: '/contact-us#student-enquiry' },
};
