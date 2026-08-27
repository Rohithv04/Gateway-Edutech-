import { FaqItem } from '@/types';

export const nusScaleHeroData = {
  eyebrow: 'YOUTH PROGRAMMES IN SINGAPORE',
  title: 'Summer and Winter AI & Machine Learning Programs with Academic Delivery by NUS SCALE',
  body: 'An eight-day Singapore learning journey combining 5 days of on-campus AI and machine learning sessions delivered by NUS SCALE, practical team project work, and student experience activities.',
  primaryCta: { label: 'Enquire About the Summer Program', href: '/contact-us?program=summer#student-enquiry' },
  secondaryCta: { label: 'Enquire About the Winter Program', href: '/contact-us?program=winter#student-enquiry' },
};

export const academicDeliveryStatement = {
  text: "The programme's academic component is delivered by the National University of Singapore through NUS SCALE. Other activities, services and arrangements are provided independently of NUS by the programme organiser and relevant service providers.",
};

export const nusScaleGlanceTiles = [
  { label: 'Location', value: 'Singapore', iconName: 'map-pin' },
  { label: 'Total Journey', value: '8 Days', iconName: 'calendar' },
  { label: 'Academic Component', value: '5 Days on Campus', iconName: 'school' },
  { label: 'Training Duration', value: '15 Hours', iconName: 'clock' },
  { label: 'Mode of Assessment', value: 'Team Project', iconName: 'users' },
  { label: 'Academic Presentation', value: 'Final Project Presentation to NUS Faculty', iconName: 'presentation' },
  { label: 'Certificate', value: 'Certificate by NUS (subject to completion terms)', iconName: 'award' },
];

export const whyJoinNusScaleData = {
  heading: 'Structured AI Exposure & Practical Problem Solving',
  body: 'Gain foundational AI knowledge, machine learning experience, and collaborative team problem-solving in Singapore. Students work under mentor guidance and present a final project evaluated by NUS faculty.',
};

export const summerProgramDetail = {
  code: 'SUMMER PROGRAM BY NUS SCALE',
  title: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
  heading: 'From core AI concepts to applied machine learning models.',
  body: 'Hands-on coding, supervised learning algorithms, model testing, and data-driven problem solving culminating in a team project.',
  whatYouWillLearn: [
    'Core AI principles and logic',
    'Machine learning algorithm types',
    'Hands-on coding and supervised learning',
    'Model testing and result evaluation',
    'Real-world data applications',
    'Collaborative project design with mentors',
    'Final project presentation to faculty',
  ],
  learningOutcomes: 'Build a strong foundation for future STEM studies, technical skill development, and real-world AI applications.',
  cta: { label: 'Enquire About the Summer Program', href: '/contact-us?program=summer#student-enquiry' },
};

export const winterProgramDetail = {
  code: 'WINTER PROGRAM BY NUS SCALE',
  title: 'Artificial Intelligence and Machine Learning Fundamentals',
  heading: 'AI foundations, emerging trends, and business applications.',
  body: 'Explore artificial intelligence principles, current industry use cases, and practical problem solving through team-based projects.',
  whatYouWillLearn: [
    'AI and machine learning foundations',
    'Core principles and ethical considerations',
    'Current AI trends and developments',
    'Real-world business case studies',
    'Practical problem-solving frameworks',
    'Team project collaboration',
    'Final project presentation to faculty',
  ],
  learningOutcomes: 'Gain essential knowledge to understand AI capabilities and identify practical business applications.',
  cta: { label: 'Enquire About the Winter Program', href: '/contact-us?program=winter#student-enquiry' },
};

export const programComparisonData = [
  {
    dimension: 'Official Programme Title',
    summer: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
    winter: 'Artificial Intelligence and Machine Learning Fundamentals',
  },
  {
    dimension: 'Primary Academic Focus',
    summer: 'Applied machine learning, hands-on algorithm implementation & model testing',
    winter: 'Foundational concepts, industry trends & real-world business use cases',
  },
  {
    dimension: 'Coding & Supervised Learning',
    summer: 'Hands-on coding and supervised learning model implementation',
    winter: 'Conceptual framework with guided examples and case studies',
  },
  {
    dimension: 'Academic Delivery',
    summer: 'Delivered by NUS SCALE (5 days on campus, 15 hours)',
    winter: 'Delivered by NUS SCALE (5 days on campus, 15 hours)',
  },
  {
    dimension: 'Mode of Assessment',
    summer: 'Team project & presentation to NUS faculty',
    winter: 'Team project & presentation to NUS faculty',
  },
  {
    dimension: 'Total Programme Journey',
    summer: '8 Days in Singapore',
    winter: '8 Days in Singapore',
  },
  {
    dimension: 'Certificate Award',
    summer: 'Certificate by NUS (Subject to 85% attendance, passing assignments & evaluation)',
    winter: 'Certificate by NUS (Subject to 85% attendance, passing assignments & evaluation)',
  },
];

export const eightDayJourneyData = [
  {
    day: 'Day 1',
    title: 'Arrival & Orientation',
    description: 'Arrival, check-in, and programme orientation.',
    isAcademic: false,
    tag: 'Arrival & Welcome',
  },
  {
    day: 'Day 2',
    title: 'AI Foundations',
    description: 'Introduction to AI concepts, logic, and core principles (NUS SCALE).',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 3',
    title: 'Machine Learning',
    description: 'Hands-on coding and supervised learning models (NUS SCALE).',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 4',
    title: 'Data & Model Application',
    description: 'Testing models and interpreting real-world data (NUS SCALE).',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 5',
    title: 'Project Sprint',
    description: 'Collaborative AI solution development with mentor support (NUS SCALE).',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 6',
    title: 'Final Project Showcase',
    description: 'Project presentation to NUS faculty and academic wrap-up.',
    isAcademic: true,
    tag: 'Faculty Review & Completion',
  },
  {
    day: 'Day 7',
    title: 'Singapore Experience',
    description: 'Indicative Sentosa and Universal Studios educational visits (subject to confirmed package).',
    isAcademic: false,
    tag: 'Indicative Student Experience',
  },
  {
    day: 'Day 8',
    title: 'Departure & Closing',
    description: 'Programme closing, farewell, and departure arrangements.',
    isAcademic: false,
    tag: 'Closing & Departure',
  },
];

export const learningExperienceCards = [
  {
    title: 'Campus Learning in Singapore',
    description: 'Structured academic exposure at NUS with faculty-led sessions.',
    iconName: 'landmark',
  },
  {
    title: 'AI & Machine Learning Track',
    description: 'Explore core algorithms, modern trends, and practical tools.',
    iconName: 'binary',
  },
  {
    title: 'Team Project Collaboration',
    description: 'Apply learning through group sprints with mentor guidance.',
    iconName: 'users-2',
  },
  {
    title: 'Faculty Presentation',
    description: 'Showcase solutions directly to NUS faculty for feedback.',
    iconName: 'presentation',
  },
];

export const completionRequirementsData = {
  heading: 'Programme completion requirements',
  intro: 'To receive the Certificate by NUS, participants must satisfy the following criteria:',
  requirements: [
    'Maintain at least 85% attendance across all sessions.',
    'Complete and pass all assignments and the team project.',
    'Submit the post-programme evaluation.',
  ],
  footerNote: "Certificate eligibility is subject to meeting these criteria and applicable programme terms.",
};

export const whoCanEnquireData = {
  heading: 'Who can enquire?',
  body: 'Open to students, parents, schools, and youth groups. Contact us with participant age, grade level, and group size to confirm intake eligibility.',
};

export const preRegistrationChecklist = {
  heading: 'What to request before registering',
  points: [
    'Confirmed Summer or Winter intake dates',
    'Participant age and grade eligibility',
    'Fee structure, schedule, and cancellation terms',
    'Accommodation, meals, and local transport inclusions',
    'Visa and travel document guidelines',
    'Supervision and emergency protocols for minors',
    'Academic syllabus and daily timetable',
    'Certificate criteria and completion terms',
  ],
};

export const nusScaleFaqsData: FaqItem[] = [
  {
    question: 'Is the full eight-day programme delivered by NUS?',
    answer: 'No. NUS SCALE delivers the academic component (5 days on campus, 15 hours). Other experiential and logistical arrangements are provided independently by the organiser.',
  },
  {
    question: 'What is the difference between the Summer and Winter Programs?',
    answer: 'The Summer Program focuses on machine learning applications with hands-on coding and model testing. The Winter Program emphasizes AI fundamentals, trends, and business use cases.',
  },
  {
    question: 'How are participants assessed?',
    answer: 'Assessment is based on a collaborative team project and a final presentation delivered to NUS faculty.',
  },
  {
    question: 'Will every participant receive a certificate?',
    answer: 'Participants who achieve at least 85% attendance, pass all assignments/projects, and submit the evaluation receive a Certificate by NUS.',
  },
  {
    question: 'Are Sentosa and Universal Studios activities guaranteed?',
    answer: 'These activities are part of the indicative itinerary and are subject to availability, permissions, and the confirmed package.',
  },
  {
    question: 'How can I confirm dates, fees, and inclusions?',
    answer: 'Submit an enquiry stating your preferred track (Summer or Winter), participant age, and whether enquiring as an individual or group.',
  },
];

export const nusScaleFinalCtaData = {
  heading: 'Take your next step into AI and machine learning in Singapore.',
  body: 'Submit your details for the Summer or Winter intake. Our Singapore team will provide full syllabus details, dates, fees, and registration steps.',
  primaryCta: { label: 'Enquire About the Summer Program', href: '/contact-us?program=summer#student-enquiry' },
  secondaryCta: { label: 'Enquire About the Winter Program', href: '/contact-us?program=winter#student-enquiry' },
};
