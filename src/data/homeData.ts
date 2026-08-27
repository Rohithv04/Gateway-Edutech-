import { FaqItem, StepItem } from '@/types';

export const homeHeroData = {
  eyebrow: 'INTERNATIONAL EDUCATION GUIDANCE FROM SINGAPORE',
  title: 'Find the Right Course. Choose the Right Country. Move Forward with Confidence.',
  body: 'Planning to study abroad involves more than selecting a university. You need to compare courses, understand entry requirements, prepare documents, plan your finances and navigate the application process. Gateway Edutech SEA brings these steps together through practical, personalised guidance for students and education partners.',
  primaryCta: { label: 'Book a Student Consultation', href: '/contact-us#student-enquiry' },
  secondaryCta: { label: 'Explore Courses and Destinations', href: '/popular-courses' },
  trustLine: 'Singapore-based guidance | International study options | Support from enquiry to pre-departure',
};

export const homeIntroData = {
  eyebrow: 'YOUR STUDY ABROAD JOURNEY, MADE CLEARER',
  heading: 'International education decisions should begin with the right information.',
  body: 'Every student has a different academic record, budget, career direction and preferred destination. Our role is to help you understand the options that fit your profile—not to push you towards a one-size-fits-all choice. We support students in comparing study pathways, preparing applications and planning each stage of their international education journey.',
};

export const whyChooseUsData = [
  {
    title: 'Profile-first guidance',
    description: 'We begin by understanding your education, interests, goals, budget and preferred timeline before recommending options.',
    iconName: 'user-check',
  },
  {
    title: 'Course and destination matching',
    description: 'We help you compare relevant programmes and countries based on academic suitability and practical considerations.',
    iconName: 'compass',
  },
  {
    title: 'End-to-end application support',
    description: 'Receive structured guidance for institution applications, supporting documents, visa preparation and pre-departure planning.',
    iconName: 'file-check',
  },
  {
    title: 'Support for students and agents',
    description: 'We work with individual students as well as education partners looking for dependable international study pathways.',
    iconName: 'users',
  },
];

export const supportStepsData: StepItem[] = [
  {
    number: 1,
    title: 'Understand your profile',
    description: 'We review your academic background, interests, career direction, destination preferences and budget.',
  },
  {
    number: 2,
    title: 'Shortlist suitable options',
    description: 'We identify relevant courses, institutions and study destinations for further comparison.',
  },
  {
    number: 3,
    title: 'Prepare your application',
    description: 'We guide you through application forms, academic documents, statements and institution-specific requirements.',
  },
  {
    number: 4,
    title: 'Plan the next steps',
    description: 'Where applicable, we support scholarship enquiries, visa-document preparation, accommodation planning and pre-departure orientation.',
  },
  {
    number: 5,
    title: 'Stay informed',
    description: 'We help you understand timelines, outstanding actions and the information you need before travelling.',
  },
];

export const popularFieldsHomeData = {
  intro: 'Explore broad study areas and speak with our advisors to identify programmes that match your qualifications and goals.',
  fields: [
    {
      id: 'hospitality-hotel-management',
      title: 'Hospitality & Hotel Management',
      description: 'Build knowledge across hotel operations, food and beverage, customer experience, events and tourism services.',
      iconName: 'hotel',
      href: '/popular-courses#hospitality-hotel-management',
    },
    {
      id: 'engineering-technology',
      title: 'Engineering & Technology',
      description: 'Explore programmes in mechanical, civil, electrical, electronics, computing and other technology-led disciplines.',
      iconName: 'cpu',
      href: '/popular-courses#engineering-technology',
    },
    {
      id: 'health-sciences',
      title: 'Health Sciences',
      description: 'Consider study pathways in public health, healthcare management, biomedical sciences and allied health fields.',
      iconName: 'activity',
      href: '/popular-courses#health-sciences',
    },
    {
      id: 'medicine',
      title: 'Medicine',
      description: 'Understand available medical study pathways, academic eligibility and country-specific requirements before applying.',
      iconName: 'stethoscope',
      href: '/popular-courses#medicine',
    },
  ],
  cta: { label: 'View All Course Categories', href: '/popular-courses' },
};

export const studyDestinationsHomeData = {
  intro: 'Your ideal destination depends on programme availability, entry requirements, education costs, visa conditions, lifestyle preferences and long-term plans. We help you compare these factors before you decide.',
  destinations: [
    {
      id: 'singapore',
      name: 'Study in Singapore',
      description: 'Explore education pathways in a globally connected Asian learning environment, with guidance from our Singapore-based team.',
      badge: 'Asia Hub',
    },
    {
      id: 'australia',
      name: 'Study in Australia',
      description: 'Compare a wide range of course options and understand the steps involved in preparing an international student application.',
      badge: 'Oceania',
    },
    {
      id: 'canada',
      name: 'Study in Canada',
      description: 'Review suitable programmes, institution requirements and current application considerations for international students.',
      badge: 'North America',
    },
    {
      id: 'united-kingdom',
      name: 'Study in the United Kingdom',
      description: 'Explore undergraduate, postgraduate, foundation and pathway options across a broad range of disciplines.',
      badge: 'Europe',
    },
    {
      id: 'europe',
      name: 'Study in Europe',
      description: 'Compare study opportunities across countries including Germany, France, Italy, Portugal, Latvia, Lithuania, the Czech Republic and Norway.',
      badge: 'Continental Europe',
    },
    {
      id: 'united-arab-emirates',
      name: 'Study in the UAE',
      description: 'Explore programmes in a growing regional education hub with international institutions and diverse student communities.',
      badge: 'Middle East',
    },
  ],
  cta: { label: 'Explore All Study Destinations', href: '/study-abroad' },
};

export const studentServicesHomeData = {
  services: [
    {
      title: 'Study abroad counselling',
      description: 'Clear guidance based on your profile, academic goals and preferred study route.',
      iconName: 'messages-square',
    },
    {
      title: 'Admission application support',
      description: 'Help with institution applications, document checklists and submission planning.',
      iconName: 'file-text',
    },
    {
      title: 'Student visa guidance',
      description: 'Support in understanding required documents and preparing your application for the relevant authority.',
      iconName: 'shield-check',
    },
    {
      title: 'Scholarship guidance',
      description: 'Information on institution-based scholarships and other financial-support options that may match your profile.',
      iconName: 'award',
    },
    {
      title: 'Accommodation support',
      description: 'Guidance on common housing options, location, budget and practical living considerations.',
      iconName: 'home',
    },
    {
      title: 'Pre-departure preparation',
      description: 'Information to help you plan travel, arrival, study expectations and day-to-day life abroad.',
      iconName: 'plane-takeoff',
    },
  ],
  cta: { label: 'View All Study Services', href: '/study-services' },
};

export const nusScaleSpotlightData = {
  eyebrow: 'SEASONAL YOUTH PROGRAMMES IN SINGAPORE',
  heading: 'Explore AI and Machine Learning through an eight-day youth programme in Singapore.',
  body: "Gateway Edutech SEA offers seasonal youth programmes that combine academic learning, a collaborative team project and student experience activities. The academic component is delivered by the National University of Singapore through NUS SCALE. Participants complete five days of on-campus learning, 15 hours of training and a final project presentation as part of an eight-day Singapore journey.",
  highlights: [
    { label: 'Campus Learning', value: 'Five days on campus' },
    { label: 'Training Hours', value: '15 hours of training' },
    { label: 'Assessment Mode', value: 'Team-project assessment' },
    { label: 'Certification', value: 'Certificate by NUS, subject to successful completion requirements' },
  ],
  summerProgram: {
    title: 'Summer Program',
    subtitle: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
    description: 'Build practical exposure to supervised learning, data and model application, result interpretation and real-world AI problem-solving.',
    href: '/nus-scale-youth-programmes#summer-program',
  },
  winterProgram: {
    title: 'Winter Program',
    subtitle: 'Artificial Intelligence and Machine Learning Fundamentals',
    description: 'Develop a clear understanding of AI concepts, machine learning principles, current trends and applications in modern businesses.',
    href: '/nus-scale-youth-programmes#winter-program',
  },
  academicDeliveryDisclaimer: "NUS SCALE delivers the programme's academic component. Other activities, services and arrangements are provided independently and are subject to the confirmed programme package.",
  cta: { label: 'Explore NUS SCALE Youth Programmes', href: '/nus-scale-youth-programmes' },
};

export const agentPartnerHomeData = {
  eyebrow: 'FOR EDUCATION AGENTS AND INSTITUTIONAL PARTNERS',
  heading: 'Looking for international study pathways for your students?',
  body: 'Gateway Edutech SEA works with education agents and institutional partners seeking responsive coordination, course information and application support. Share your student profiles or partnership requirements with our team to discuss available opportunities.',
  cta: { label: 'Submit an Agent Enquiry', href: '/contact-us#partner-enquiry' },
};

export const homeFaqsData: FaqItem[] = [
  {
    question: 'When should I begin planning to study abroad?',
    answer: 'Starting early gives you more time to compare courses, prepare documents, meet language or academic requirements and plan your finances. The ideal timeline varies by institution and intake.',
  },
  {
    question: 'Can Gateway Edutech SEA guarantee admission or a visa?',
    answer: 'No. Admission and visa decisions are made by educational institutions and government authorities. We help you prepare and submit a stronger, more complete application.',
  },
  {
    question: 'Do you help students who are unsure about the right course?',
    answer: 'Yes. Our consultation begins with your academic background, interests, goals and practical preferences so that you can compare suitable study pathways.',
  },
  {
    question: 'Do you support scholarship applications?',
    answer: 'We provide information on relevant scholarship or financial-aid opportunities and help students understand available requirements. Scholarship awards are determined by the provider.',
  },
];

export const homeFinalCtaData = {
  heading: 'Your next step begins with a clearer plan.',
  body: 'Share your education background, preferred course and destination with our team. We will help you understand suitable options and the next actions in your application journey.',
  cta: { label: 'Book a Consultation', href: '/contact-us#student-enquiry' },
};
