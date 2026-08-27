import { StepItem, StudentService } from '@/types';

export const servicesHeroData = {
  eyebrow: 'SUPPORT AT EVERY IMPORTANT STAGE',
  title: 'Study Abroad Services Designed to Make the Process Clearer',
  body: 'From selecting a course to preparing for departure, international education involves many connected decisions. Gateway Edutech SEA provides structured guidance to help students understand requirements, organise documents and move through each stage with greater confidence.',
  cta: { label: 'Discuss Your Study Plan', href: '/contact-us#student-enquiry' },
};

export const allStudentServices: StudentService[] = [
  {
    id: 'counselling',
    number: 1,
    title: 'Study abroad counselling and profile assessment',
    body: 'Our counselling process begins with your academic qualifications, subject interests, career direction, budget, destination preferences and intake timeline. We use this information to help you identify realistic programme and pathway options.',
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
    body: 'We help you compare available programmes and institutions based on academic fit, programme structure, entry requirements, location, estimated costs and your personal priorities.',
    supportIncludes: [
      'Course shortlisting',
      'Pathway comparison',
      'Entry-requirement review',
      'Institution application planning',
      'Clarification of progression routes',
    ],
  },
  {
    id: 'admission-support',
    number: 3,
    title: 'Admission application support',
    body: 'A complete and well-organised application reduces avoidable delays. We help you understand institution requirements and coordinate the documents needed for submission.',
    supportIncludes: [
      'Application checklists',
      'Academic-document review',
      'Form guidance',
      'Statement and supporting-document coordination',
      'Follow-up on application status where applicable',
    ],
    disclaimer: 'Final admission decisions are made by the educational institution.',
  },
  {
    id: 'visa-guidance',
    number: 4,
    title: 'Student visa guidance',
    body: 'Visa requirements vary by country and can change. We guide students in understanding the relevant process, preparing required information and organising supporting documents for submission to the appropriate authority.',
    supportIncludes: [
      'Requirement checklist',
      'Document organisation',
      'Form guidance',
      'Timeline planning',
      'Pre-submission review',
      'Updates on outstanding information',
    ],
    disclaimer: 'Gateway Edutech SEA does not issue visas and cannot guarantee approval. Visa decisions are made only by the relevant government authority.',
  },
  {
    id: 'scholarship-guidance',
    number: 5,
    title: 'Scholarship and financial-aid guidance',
    body: 'International education can require significant financial planning. We help students identify scholarships, bursaries or institution-based financial support that may be relevant to their profile and programme.',
    supportIncludes: [
      'Opportunity identification',
      'Eligibility review',
      'Document checklist',
      'Deadline planning',
      'Guidance on institution-specific application steps',
    ],
    disclaimer: 'Scholarship availability and award decisions are controlled by the scholarship provider or institution.',
  },
  {
    id: 'accommodation',
    number: 6,
    title: 'Student accommodation support',
    body: 'Where you live can shape your overall study experience. We help students understand common accommodation types and evaluate options using budget, location, travel time, facilities, contract terms and personal preferences.',
    commonOptions: [
      'Institution-managed residences',
      'Private student accommodation',
      'Homestays',
      'Shared apartments',
      'Private off-campus housing',
    ],
    disclaimer: 'Important note: Students should review contracts, deposits, cancellation terms, commute, safety and included services before confirming accommodation.',
  },
  {
    id: 'immersion',
    number: 7,
    title: 'Singapore immersion programmes',
    body: 'Short programmes that combine academic exposure and cultural learning. Gateway Edutech SEA can coordinate customised immersion programmes for schools, colleges and student groups visiting Singapore. Programme structure, duration and activities can be adapted to the group’s age, learning objectives and institutional requirements. Seasonal options include Summer and Winter AI and Machine Learning youth programmes whose academic component is delivered by NUS SCALE.',
    featuredSeasonal: {
      summer: {
        title: 'Summer Program',
        desc: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
      },
      winter: {
        title: 'Winter Program',
        desc: 'Artificial Intelligence and Machine Learning Fundamentals',
      },
      academicExposure: 'Learning sessions may be delivered by faculty or industry professionals on selected themes. Depending on the approved programme, students may also participate in campus visits, company visits, workshops or discussions with business leaders.',
      culturalImmersion: 'Students can experience Singapore’s multicultural environment through guided educational visits and activities that introduce local history, communities, public spaces and everyday life.',
    },
    disclaimer: 'All visits, speakers, institutions and activities are subject to availability, confirmation, permissions and the agreed programme scope.',
  },
  {
    id: 'pre-departure',
    number: 8,
    title: 'Pre-departure orientation',
    body: 'Before students travel, we provide practical information to help them prepare for arrival and understand the transition into a new academic and cultural environment.',
    topics: [
      'Travel preparation',
      'Required documents',
      'Airport and arrival planning',
      'Accommodation check-in',
      'Local transport',
      'Communication',
      'Budgeting',
      'Academic expectations',
      'Personal safety',
      'Cultural adjustment',
    ],
  },
  {
    id: 'progression-pathways',
    number: 9,
    title: 'Academic progression pathways',
    body: 'Students already studying in Singapore or elsewhere may want to progress to a higher qualification, transfer into a related programme or explore another destination. We help review available progression options based on completed studies, academic results and the receiving institution’s requirements.',
    supportIncludes: [
      'Transcript and credit evaluation review',
      'Progression pathway mapping',
      'Higher qualification comparison',
      'Cross-destination transfer guidance',
      'Timeline and intake synchronisation',
    ],
  },
];

export const sevenStepProcessData: StepItem[] = [
  {
    number: 1,
    title: 'Initial consultation and profile assessment',
    description: 'Review your qualifications, interests, budget, and goals.',
  },
  {
    number: 2,
    title: 'Course, pathway and destination research',
    description: 'Identify matching institutions and countries for thorough comparison.',
  },
  {
    number: 3,
    title: 'Shortlisting and application planning',
    description: 'Narrow down target options and outline required milestones and timelines.',
  },
  {
    number: 4,
    title: 'Institution application preparation',
    description: 'Coordinate complete academic dossiers, forms, and statements.',
  },
  {
    number: 5,
    title: 'Offer review and next-step coordination',
    description: 'Evaluate admissions offers, acceptance conditions, and deposit deadlines.',
  },
  {
    number: 6,
    title: 'Visa-document and financial planning guidance',
    description: 'Organise visa documentation and financial evidence in line with authority requirements.',
  },
  {
    number: 7,
    title: 'Accommodation and pre-departure preparation',
    description: 'Finalise housing options, travel readiness, and orientation for arrival.',
  },
];

export const firstConsultationChecklist = {
  heading: 'What to prepare for your first consultation',
  points: [
    'Passport copy, if available',
    'Latest academic transcripts and certificates',
    'English-language test scores, if completed',
    'Current CV or work-experience details for postgraduate applications',
    'Preferred course, countries and intake',
    'Estimated education budget',
    'Any previous visa refusals or application history that must be disclosed',
  ],
};

export const servicesFinalCtaData = {
  heading: 'Get a clear checklist for your next step.',
  body: 'Share your profile and study plan with our team. We will help you understand the services relevant to your application journey.',
  cta: { label: 'Request a Consultation', href: '/contact-us#student-enquiry' },
};
