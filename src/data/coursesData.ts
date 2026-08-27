import { CourseCategory, FaqItem, StepItem } from '@/types';

export const coursesHeroData = {
  eyebrow: 'EXPLORE INTERNATIONAL STUDY OPTIONS',
  title: 'Find a Course That Fits Your Strengths and Future Direction',
  body: 'Choosing the right course aligns your academic strengths with future career goals. Explore popular disciplines below and connect with our advisors to compare programmes, prerequisites, and global universities.',
  cta: { label: 'Get Course Guidance', href: '#categories' },
};

export const courseSelectionChecklist = {
  heading: 'Begin with fit—not popularity alone.',
  body: 'Before shortlisting a course, evaluate your subject strengths, desired qualification level, financial budget, and target study destinations. We guide you through each factor.',
  points: [
    'Academic prerequisites and subject eligibility',
    'Curriculum structure and specialisations',
    'Qualification level and progression route',
    'Tuition costs, living expenses, and scholarships',
    'Destination fit and current visa policies',
    'Personal interests and long-term career goals',
  ],
};

export const allCourseCategories: CourseCategory[] = [
  {
    id: 'arts-humanities-social-sciences',
    name: 'Arts, Humanities & Social Sciences',
    description: 'Explore communication, culture, human behaviour, media, and global affairs.',
    commonAreas: 'Psychology, media, international relations, journalism, and humanities.',
    iconName: 'book-open',
  },
  {
    id: 'hospitality-hotel-management',
    name: 'Hospitality & Hotel Management',
    description: 'Operational and leadership skills for hotels, resorts, culinary arts, and events.',
    commonAreas: 'Hotel management, food & beverage, event management, and luxury hospitality.',
    iconName: 'hotel',
  },
  {
    id: 'travel-tourism',
    name: 'Travel & Tourism',
    description: 'Management, aviation services, and destination marketing in global tourism.',
    commonAreas: 'Tourism management, aviation operations, sustainable tourism, and visitor experience.',
    iconName: 'compass',
  },
  {
    id: 'engineering-technology',
    name: 'Engineering & Technology',
    description: 'Technical and analytical disciplines applying computing, science, and engineering.',
    commonAreas: 'Computer science, software, mechanical, electrical, and civil engineering.',
    iconName: 'cpu',
  },
  {
    id: 'foundation-pathway-programmes',
    name: 'Foundation & Pathway Programmes',
    description: 'Preparatory routes bridging academic or English prerequisites for direct university entry.',
    commonAreas: 'International foundation year, diploma-to-degree pathways, and pre-masters bridging.',
    iconName: 'graduation-cap',
  },
  {
    id: 'health-sciences',
    name: 'Health Sciences',
    description: 'Healthcare administration, biomedical sciences, and community health disciplines.',
    commonAreas: 'Public health, healthcare management, biomedical science, and nutrition.',
    iconName: 'activity',
  },
  {
    id: 'medicine',
    name: 'Medicine',
    description: 'Comprehensive medical qualifications, clinical prerequisites, and international recognition.',
    commonAreas: 'Undergraduate medicine (MBBS/MD), pre-medical pathways, and clinical sciences.',
    iconName: 'stethoscope',
  },
];

export const courseConsultationSteps: StepItem[] = [
  {
    number: 1,
    title: 'Share Qualifications',
    description: 'Submit your academic transcripts, subjects, and language test scores.',
  },
  {
    number: 2,
    title: 'Define Preferences',
    description: 'Specify your target study discipline, countries, intake, and budget.',
  },
  {
    number: 3,
    title: 'Explore Pathways',
    description: 'Receive tailored programme recommendations and entry criteria.',
  },
  {
    number: 4,
    title: 'Compare Shortlist',
    description: 'Evaluate curriculum, tuition, and admissions requirements before applying.',
  },
];

export const courseFaqsData: FaqItem[] = [
  {
    question: 'Can I apply if my previous qualification is in a different subject?',
    answer: 'Yes, for many disciplines. Some conversion programmes accept diverse academic backgrounds, while specialized technical degrees require relevant subject prerequisites.',
  },
  {
    question: 'What is a foundation or pathway programme?',
    answer: 'A foundation programme provides academic and English-language preparation, enabling direct progression to an undergraduate degree upon successful completion.',
  },
  {
    question: 'Can you help me compare similar courses in different countries?',
    answer: 'Yes. We compare curriculum structure, tuition fees, entry criteria, and post-study opportunities across multiple destinations.',
  },
  {
    question: 'Do you guarantee employment after course completion?',
    answer: 'No. Employment outcomes depend on individual merit, professional skills, market conditions, and immigration regulations.',
  },
];

export const coursesFinalCtaData = {
  heading: 'Start with a profile-based course consultation.',
  body: 'Share your academic background and subject interests with our advisors to shortlist matching courses and admission criteria.',
  cta: { label: 'Book a Course Consultation', href: '/contact-us#student-enquiry' },
};
