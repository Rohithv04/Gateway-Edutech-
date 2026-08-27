import { FaqItem } from '@/types';

export const nusScaleHeroData = {
  eyebrow: 'YOUTH PROGRAMMES IN SINGAPORE',
  title: 'Summer and Winter AI & Machine Learning Programs with Academic Delivery by NUS SCALE',
  body: 'Experience a structured eight-day learning journey in Singapore that combines on-campus academic sessions, practical project work and student experience activities. The academic component is delivered by the National University of Singapore through its School of Continuing and Lifelong Education, NUS SCALE.',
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
  { label: 'Certificate', value: 'Certificate by NUS, subject to meeting all programme completion requirements', iconName: 'award' },
];

export const whyJoinNusScaleData = {
  heading: 'Structured Academic Exposure & Real-World Problem Solving',
  body: 'Participants gain structured academic exposure to artificial intelligence and machine learning in Singapore. The learning journey combines foundational concepts, practical problem-solving, teamwork, mentor guidance and a final project showcase. It is designed to help young learners understand how AI and machine learning work and how they can be applied to real-world and business challenges.',
};

export const summerProgramDetail = {
  code: 'SUMMER PROGRAM BY NUS SCALE',
  title: 'Artificial Intelligence and Machine Learning - Machine Learning Applications',
  heading: 'Move from AI and machine learning concepts to practical applications.',
  body: 'The Summer Program introduces participants to key AI and machine learning technologies, including different types of machine learning algorithms. Students build hands-on experience through coding, supervised learning, data and model application, result interpretation and a collaborative project based on practical problem-solving.',
  whatYouWillLearn: [
    'Core artificial intelligence concepts, logic and principles',
    'The fundamentals of machine learning and common algorithm types',
    'Hands-on coding and supervised learning models',
    'How to test models and interpret results',
    'How AI and machine learning can be applied to real-world data',
    'How to develop an AI solution collaboratively with mentor guidance',
    'How to communicate and present a project to faculty',
  ],
  learningOutcomes: 'By the end of the programme, participants should have a stronger foundation for developing their AI skillset through future study, training and career exploration. They should also be better able to identify opportunities to use AI to improve personal, academic or business performance.',
  cta: { label: 'Enquire About the Summer Program', href: '/contact-us?program=summer#student-enquiry' },
};

export const winterProgramDetail = {
  code: 'WINTER PROGRAM BY NUS SCALE',
  title: 'Artificial Intelligence and Machine Learning Fundamentals',
  heading: 'Build a clear foundation in AI, machine learning trends and business applications.',
  body: 'The Winter Program helps participants understand what artificial intelligence and machine learning are, the principles behind them and how these technologies are being used today. Students connect AI basics and machine learning principles with current industry trends, real examples, business use cases and practical solutions.',
  whatYouWillLearn: [
    'What artificial intelligence and machine learning are',
    'The core principles behind AI and machine learning',
    'Current AI and machine learning trends',
    'Real examples of AI in modern businesses',
    'Business applications, use cases and practical solutions',
    'Collaborative problem-solving through a team project',
    'How to present a final project to faculty',
  ],
  learningOutcomes: 'By the end of the programme, participants should have a solid foundation for further AI learning and career development. They should also have the basic knowledge needed to recognise opportunities for AI to support personal and business performance.',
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
    summer: 'Applied machine learning, hands-on algorithm implementation, data modeling & testing',
    winter: 'Foundational concepts, industry trends, real-world case studies & business applications',
  },
  {
    dimension: 'Coding & Supervised Learning',
    summer: 'Intensive hands-on coding and supervised learning model implementation',
    winter: 'Conceptual understanding with practical examples and use cases',
  },
  {
    dimension: 'Academic Delivery',
    summer: 'Delivered by NUS SCALE (5 days on campus, 15 hours)',
    winter: 'Delivered by NUS SCALE (5 days on campus, 15 hours)',
  },
  {
    dimension: 'Mode of Assessment',
    summer: 'Team project & final project presentation to NUS faculty',
    winter: 'Team project & final project presentation to NUS faculty',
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
    title: 'Arrival and orientation',
    description: 'Arrival, welcome and programme orientation.',
    isAcademic: false,
    tag: 'Arrival & Welcome',
  },
  {
    day: 'Day 2',
    title: 'AI foundation faculty session',
    description: 'Introduction to AI concepts, logic and core principles, delivered as part of the NUS SCALE academic component.',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 3',
    title: 'Machine learning',
    description: 'Hands-on coding and supervised learning models, delivered as part of the NUS SCALE academic component.',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 4',
    title: 'Data and model application',
    description: 'Testing models and interpreting results, delivered as part of the NUS SCALE academic component.',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 5',
    title: 'Project sprint',
    description: 'AI solution development with mentor guidance as part of the NUS SCALE academic component.',
    isAcademic: true,
    tag: 'NUS SCALE Academic Component',
  },
  {
    day: 'Day 6',
    title: 'Final project showcase',
    description: 'Project presentation to NUS faculty and completion of the academic component.',
    isAcademic: true,
    tag: 'Faculty Review & Completion',
  },
  {
    day: 'Day 7',
    title: 'Singapore student experience',
    description: 'An indicative Sentosa tour, Universal Studios visit and student experience activities. The final itinerary is subject to availability, confirmation, permissions and the agreed package.',
    isAcademic: false,
    tag: 'Indicative Student Experience',
  },
  {
    day: 'Day 8',
    title: 'Departure and wrap-up',
    description: 'Programme closing and departure arrangements.',
    isAcademic: false,
    tag: 'Closing & Departure',
  },
];

export const learningExperienceCards = [
  {
    title: 'Campus learning and global exposure',
    description: 'Gain structured academic exposure in Singapore through a focused AI learning journey.',
    iconName: 'landmark',
  },
  {
    title: 'AI and machine learning track',
    description: 'Explore AI basics, machine learning principles, current trends and applications.',
    iconName: 'binary',
  },
  {
    title: 'Team project',
    description: 'Apply learning through collaborative project work, mentor guidance and practical problem-solving.',
    iconName: 'users-2',
  },
  {
    title: 'Final project presentation',
    description: 'Present the completed project to NUS faculty for review as the final academic component.',
    iconName: 'presentation',
  },
];

export const completionRequirementsData = {
  heading: 'Programme completion requirements',
  intro: 'To complete the programme successfully, participants must meet all of the following requirements:',
  requirements: [
    'Achieve a minimum attendance rate of 85%.',
    'Complete and pass all assignments and projects within the required timeline.',
    'Complete the post-programme evaluation.',
  ],
  footerNote: "Certificate eligibility is subject to successful completion of these requirements and the programme's applicable terms.",
};

export const whoCanEnquireData = {
  heading: 'Who can enquire?',
  body: 'Students, parents, schools, colleges, education agents and organised youth groups may enquire. Eligibility can vary by intake, so the team will confirm participant suitability, group profile and readiness before registration.',
};

export const preRegistrationChecklist = {
  heading: 'What to request before registering',
  points: [
    'Confirmed Summer or Winter intake dates',
    'Participant age or grade eligibility',
    'Fees, payment schedule and cancellation terms',
    'Travel, accommodation, meals, transport and insurance inclusions',
    'Visa and entry-document requirements, where applicable',
    'Supervision, safeguarding and emergency arrangements for minors',
    'Final academic timetable and activity itinerary',
    'Certificate terms and completion requirements',
  ],
};

export const nusScaleFaqsData: FaqItem[] = [
  {
    question: 'Is the full eight-day programme delivered by NUS?',
    answer: 'No. NUS SCALE delivers the academic component. Other activities, services and arrangements are provided independently of NUS by the programme organiser and relevant service providers.',
  },
  {
    question: 'What is the difference between the Summer and Winter Programs?',
    answer: 'The Summer Program places greater emphasis on machine learning applications, including hands-on coding, model testing, result interpretation and work with real-world data. The Winter Program focuses on AI and machine learning fundamentals, current trends and applications in modern businesses. The final confirmed syllabus should be reviewed before registration.',
  },
  {
    question: 'How are participants assessed?',
    answer: 'The stated mode of assessment is a team project, including a final project presentation to NUS faculty.',
  },
  {
    question: 'Will every participant receive a certificate?',
    answer: 'Certificate eligibility depends on meeting the programme completion requirements, including at least 85% attendance, passing the required assignments and projects, and completing the post-programme evaluation.',
  },
  {
    question: 'Are the Sentosa and Universal Studios activities guaranteed?',
    answer: 'These activities form part of the indicative student journey. They remain subject to availability, confirmation, permissions and the agreed programme package.',
  },
  {
    question: 'How can I confirm dates, fees and inclusions?',
    answer: 'Submit an enquiry and specify whether you are interested in the Summer or Winter Program, the participant\'s age or grade level, country of residence, preferred intake and whether you are enquiring as an individual or a group.',
  },
];

export const nusScaleFinalCtaData = {
  heading: 'Take your next step into AI and machine learning in Singapore.',
  body: 'Tell us whether you are interested in the Summer or Winter Program and share the participant or group profile. Our team will provide the available intake information, confirmed eligibility, fees, inclusions and registration steps.',
  primaryCta: { label: 'Enquire About the Summer Program', href: '/contact-us?program=summer#student-enquiry' },
  secondaryCta: { label: 'Enquire About the Winter Program', href: '/contact-us?program=winter#student-enquiry' },
};
