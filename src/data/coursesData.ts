import { CourseCategory, FaqItem, StepItem } from '@/types';

export const coursesHeroData = {
  eyebrow: 'EXPLORE INTERNATIONAL STUDY OPTIONS',
  title: 'Find a Course That Fits Your Strengths and Future Direction',
  body: 'The right course should connect your academic background, interests and future plans. Explore our popular study areas below, then speak with an advisor to compare suitable programmes, institutions, destinations and entry requirements.',
  cta: { label: 'Get Course Guidance', href: '#categories' },
};

export const courseSelectionChecklist = {
  heading: 'Begin with fit—not popularity alone.',
  body: 'Before shortlisting a programme, consider what you enjoy learning, the subjects you perform well in, the qualification level you need, the type of work you may want to pursue and the countries that offer suitable pathways. We help you evaluate these factors together.',
  points: [
    'Academic eligibility and prerequisite subjects',
    'Programme content and specialisations',
    'Qualification level and progression route',
    'Tuition, living costs and available funding',
    'Destination preferences and current visa conditions',
    'Personal interests and future career direction',
  ],
};

export const allCourseCategories: CourseCategory[] = [
  {
    id: 'arts-humanities-social-sciences',
    name: 'Arts, Humanities & Social Sciences',
    description: 'Explore disciplines that examine people, society, culture, communication and ideas.',
    commonAreas: 'Business communication, psychology, sociology, media, international relations, languages, history and related fields.',
    iconName: 'book-open',
  },
  {
    id: 'architecture-built-environment',
    name: 'Architecture & Built Environment',
    description: 'Develop creative, technical and planning knowledge for the spaces and systems people use.',
    commonAreas: 'Architecture, interior architecture, construction management, quantity surveying, urban planning and related disciplines.',
    iconName: 'building',
  },
  {
    id: 'hospitality-hotel-management',
    name: 'Hospitality & Hotel Management',
    description: 'Build practical and managerial knowledge for hotels, restaurants, events and customer experience.',
    commonAreas: 'Hotel management, food and beverage, culinary management, events, resort management and hospitality business.',
    iconName: 'hotel',
  },
  {
    id: 'travel-tourism',
    name: 'Travel & Tourism',
    description: 'Study the planning, management and promotion of travel experiences, destinations and tourism services.',
    commonAreas: 'Tourism management, aviation and travel services, destination marketing, events and visitor experience.',
    iconName: 'compass',
  },
  {
    id: 'engineering-technology',
    name: 'Engineering & Technology',
    description: 'Explore problem-solving disciplines that apply science, mathematics, design and technology.',
    commonAreas: 'Mechanical, civil, electrical, electronics, mechatronics, computer, software and other engineering pathways.',
    iconName: 'cpu',
  },
  {
    id: 'foundation-pathway-programmes',
    name: 'Foundation & Pathway Programmes',
    description: 'Prepare for entry into an undergraduate degree when direct admission requirements are not yet met.',
    commonAreas: 'Foundation studies, international year programmes, academic English, diploma-to-degree pathways and bridging programmes.',
    iconName: 'graduation-cap',
  },
  {
    id: 'health-sciences',
    name: 'Health Sciences',
    description: 'Develop knowledge for healthcare, wellbeing, research, community health and allied health environments.',
    commonAreas: 'Public health, healthcare management, biomedical science, nutrition, health promotion and selected allied health pathways.',
    iconName: 'activity',
  },
  {
    id: 'medicine',
    name: 'Medicine',
    description: 'Understand available medical study pathways, academic eligibility and country-specific requirements before applying.',
    commonAreas: 'Medicine and related pre-medical or foundation pathways, subject to institution and regulatory requirements.',
    iconName: 'stethoscope',
  },
];

export const courseConsultationSteps: StepItem[] = [
  {
    number: 1,
    title: 'Share your qualifications',
    description: 'Share your academic qualifications, subjects, grades and language-test status.',
  },
  {
    number: 2,
    title: 'Define your preferences',
    description: 'Tell us your preferred course area, destination, budget and intake timeline.',
  },
  {
    number: 3,
    title: 'Receive pathway discussion',
    description: 'Receive a preliminary discussion on suitable programme types and possible pathways.',
  },
  {
    number: 4,
    title: 'Compare shortlisted options',
    description: 'Compare shortlisted options and understand entry requirements before applying.',
  },
];

export const courseFaqsData: FaqItem[] = [
  {
    question: 'Can I apply if my previous qualification is in a different subject?',
    answer: 'Possibly. Some programmes accept students from varied academic backgrounds, while others require specific subjects or prior qualifications. We will help you identify the relevant conditions.',
  },
  {
    question: 'What is a foundation or pathway programme?',
    answer: 'A foundation or pathway programme can help students build the academic or language preparation required before progressing to a degree, subject to successful completion and institution rules.',
  },
  {
    question: 'Can you help me compare similar courses in different countries?',
    answer: 'Yes. We can help you compare programme structure, entry requirements, estimated costs and other practical factors across available destinations.',
  },
  {
    question: 'Do you provide career guarantees after a course?',
    answer: 'No. Employment outcomes depend on many factors, including the student’s skills, experience, market conditions, immigration rules and employer decisions.',
  },
];

export const coursesFinalCtaData = {
  heading: 'Start with a profile-based course consultation.',
  body: 'Share your academic record, subject interests and preferred destinations. Our advisors will help you shortlist relevant course options and entry requirements.',
  cta: { label: 'Book a Course Consultation', href: '/contact-us#student-enquiry' },
};
