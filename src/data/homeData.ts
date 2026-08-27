import { FaqItem, StepItem } from '@/types';

export const homeHeroData = {
  eyebrow: 'INTERNATIONAL EDUCATION GUIDANCE FROM SINGAPORE',
  title: 'Find the Right Course. Choose the Right Country. Move Forward with Confidence.',
  body: 'Choosing an overseas university involves comparing courses, entry requirements, finances, and applications. Gateway Edutech SEA provides personalized, Singapore-based guidance to help students and education partners navigate every stage with clarity.',
  primaryCta: { label: 'Book a Student Consultation', href: '/contact-us#student-enquiry' },
  secondaryCta: { label: 'Explore Courses and Destinations', href: '/popular-courses' },
  trustLine: 'Singapore-based guidance | International study options | Support from enquiry to pre-departure',
};

export const homeIntroData = {
  eyebrow: 'YOUR STUDY ABROAD JOURNEY, MADE CLEARER',
  heading: 'International education decisions should begin with the right information.',
  body: 'Every student brings unique academic goals, budgets, and preferred destinations. We help you explore tailored study pathways and navigate university applications without one-size-fits-all recommendations.',
};

export const whyChooseUsData = [
  {
    title: 'Profile-first guidance',
    description: 'We evaluate your academic background, goals, and budget before recommending suitable study options.',
    iconName: 'user-check',
  },
  {
    title: 'Course and destination matching',
    description: 'Compare programmes and countries based on academic suitability and practical lifestyle considerations.',
    iconName: 'compass',
  },
  {
    title: 'End-to-end application support',
    description: 'Get structured assistance with institution forms, supporting documents, visa planning, and pre-departure readiness.',
    iconName: 'file-check',
  },
  {
    title: 'Support for students and agents',
    description: 'We partner with individual applicants and education agents seeking dependable international study pathways.',
    iconName: 'users',
  },
];

export const supportStepsData: StepItem[] = [
  {
    number: 1,
    title: 'Understand your profile',
    description: 'Review your academic history, career goals, budget, and destination preferences.',
  },
  {
    number: 2,
    title: 'Shortlist suitable options',
    description: 'Identify matching courses, universities, and study destinations for comparison.',
  },
  {
    number: 3,
    title: 'Prepare your application',
    description: 'Organise academic documents, personal statements, and institution submissions.',
  },
  {
    number: 4,
    title: 'Plan the next steps',
    description: 'Guidance on scholarships, visa requirements, accommodation, and travel readiness.',
  },
  {
    number: 5,
    title: 'Stay informed',
    description: 'Track intake timelines and pre-departure preparation every step of the way.',
  },
];

export const popularFieldsHomeData = {
  intro: 'Explore popular disciplines and consult our advisors to find programmes matching your qualifications.',
  fields: [
    {
      id: 'hospitality-hotel-management',
      title: 'Hospitality & Hotel Management',
      description: 'Gain practical and managerial expertise in hotel operations, customer experience, events, and tourism services.',
      iconName: 'hotel',
      href: '/popular-courses#hospitality-hotel-management',
    },
    {
      id: 'engineering-technology',
      title: 'Engineering & Technology',
      description: 'Explore technical pathways in computing, mechanical, civil, electrical, and emerging technologies.',
      iconName: 'cpu',
      href: '/popular-courses#engineering-technology',
    },
    {
      id: 'health-sciences',
      title: 'Health Sciences',
      description: 'Study healthcare management, public health, biomedical sciences, and allied health pathways.',
      iconName: 'activity',
      href: '/popular-courses#health-sciences',
    },
    {
      id: 'medicine',
      title: 'Medicine',
      description: 'Understand medical entry requirements, academic prerequisites, and country-specific pathways.',
      iconName: 'stethoscope',
      href: '/popular-courses#medicine',
    },
  ],
  cta: { label: 'View All Course Categories', href: '/popular-courses' },
};

export const studyDestinationsHomeData = {
  intro: 'Compare international study destinations by programme availability, entry criteria, tuition costs, and student visa requirements.',
  destinations: [
    {
      id: 'singapore',
      name: 'Study in Singapore',
      description: 'Global education hub offering recognised diplomas, degrees, and progression pathways.',
      badge: 'Asia Hub',
    },
    {
      id: 'australia',
      name: 'Study in Australia',
      description: 'Diverse course options, renowned universities, and transparent application processes.',
      badge: 'Oceania',
    },
    {
      id: 'canada',
      name: 'Study in Canada',
      description: 'Comprehensive college and university pathways with structured international student support.',
      badge: 'North America',
    },
    {
      id: 'united-kingdom',
      name: 'Study in the United Kingdom',
      description: 'Explore foundation, undergraduate, and postgraduate degrees across world-class institutions.',
      badge: 'Europe',
    },
    {
      id: 'europe',
      name: 'Study in Europe',
      description: 'Compare English-taught programmes across Germany, France, Italy, and continental Europe.',
      badge: 'Continental Europe',
    },
    {
      id: 'united-arab-emirates',
      name: 'Study in the UAE',
      description: 'Study in a dynamic regional education hub hosting accredited international branch campuses.',
      badge: 'Middle East',
    },
  ],
  cta: { label: 'Explore All Study Destinations', href: '/study-abroad' },
};

export const studentServicesHomeData = {
  services: [
    {
      title: 'Study abroad counselling',
      description: 'Objective advice tailored to your qualifications, interests, and budget.',
      iconName: 'messages-square',
    },
    {
      title: 'Admission application support',
      description: 'Structured support with university applications, forms, and document checklists.',
      iconName: 'file-text',
    },
    {
      title: 'Student visa guidance',
      description: 'Clear guidance on document preparation aligned with government authority standards.',
      iconName: 'shield-check',
    },
    {
      title: 'Scholarship guidance',
      description: 'Information on merit bursaries and institution-based financial aid options.',
      iconName: 'award',
    },
    {
      title: 'Accommodation support',
      description: 'Guidance on on-campus residences, private rentals, and student housing.',
      iconName: 'home',
    },
    {
      title: 'Pre-departure preparation',
      description: 'Practical briefings on travel, arrival, living costs, and academic transition.',
      iconName: 'plane-takeoff',
    },
  ],
  cta: { label: 'View All Study Services', href: '/study-services' },
};

export const nusScaleSpotlightData = {
  eyebrow: 'SEASONAL YOUTH PROGRAMMES IN SINGAPORE',
  heading: 'Explore AI and Machine Learning through an eight-day youth programme in Singapore.',
  body: 'Experience an eight-day learning journey in Singapore combining 5 days of on-campus academic sessions delivered by NUS SCALE, practical AI/ML coursework, team project presentations, and cultural activities.',
  highlights: [
    { label: 'Campus Learning', value: '5 days on campus' },
    { label: 'Training Hours', value: '15 hours of training' },
    { label: 'Assessment Mode', value: 'Team project' },
    { label: 'Certification', value: 'Certificate by NUS (subject to completion terms)' },
  ],
  summerProgram: {
    title: 'Summer Program',
    subtitle: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
    description: 'Hands-on coding, supervised learning models, data testing, and collaborative AI problem-solving.',
    href: '/nus-scale-youth-programmes#summer-program',
  },
  winterProgram: {
    title: 'Winter Program',
    subtitle: 'Artificial Intelligence and Machine Learning Fundamentals',
    description: 'Foundational AI principles, machine learning concepts, current trends, and real-world business use cases.',
    href: '/nus-scale-youth-programmes#winter-program',
  },
  academicDeliveryDisclaimer: "NUS SCALE delivers the programme's academic component. Other activities, services and arrangements are provided independently and are subject to the confirmed programme package.",
  cta: { label: 'Explore NUS SCALE Youth Programmes', href: '/nus-scale-youth-programmes' },
};

export const agentPartnerHomeData = {
  eyebrow: 'FOR EDUCATION AGENTS AND INSTITUTIONAL PARTNERS',
  heading: 'Looking for international study pathways for your students?',
  body: 'We collaborate with education agents and institutions needing reliable pathway coordination, course insights, and application support. Connect with our Singapore team to explore partnership opportunities.',
  cta: { label: 'Submit an Agent Enquiry', href: '/contact-us#partner-enquiry' },
};

export const homeFaqsData: FaqItem[] = [
  {
    question: 'When should I begin planning to study abroad?',
    answer: 'Starting 6–12 months early gives you ample time to compare programmes, prepare documents, meet language prerequisites, and organize finances.',
  },
  {
    question: 'Can Gateway Edutech SEA guarantee admission or a visa?',
    answer: 'No. Admission and visa decisions rest solely with universities and government authorities. We ensure your application is complete, accurate, and submitted effectively.',
  },
  {
    question: 'Do you help students who are unsure about the right course?',
    answer: 'Yes. We evaluate your academic background, strengths, and career aspirations to recommend matching course pathways.',
  },
  {
    question: 'Do you support scholarship applications?',
    answer: 'We help identify relevant university scholarships and assist in preparing required documentation. Awards are decided by the granting bodies.',
  },
];

export const homeFinalCtaData = {
  heading: 'Your next step begins with a clearer plan.',
  body: 'Share your academic background and study goals with our Singapore team. We will help you identify matching programmes and outline your next application steps.',
  cta: { label: 'Book a Consultation', href: '/contact-us#student-enquiry' },
};
