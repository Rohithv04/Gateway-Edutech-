import { Destination, FaqItem, StepItem } from '@/types';

export const destinationsHeroData = {
  eyebrow: 'EXPLORE GLOBAL STUDY DESTINATIONS',
  title: 'Choose a Study Destination That Matches Your Academic and Practical Needs',
  body: 'A country may look attractive at first, but the right decision depends on programme availability, academic entry requirements, education costs, visa conditions, lifestyle, language and your personal priorities. Gateway Edutech SEA helps you compare these factors before you apply.',
  cta: { label: 'Get Destination Guidance', href: '#destinations-explorer' },
};

export const destinationComparisonChecklist = {
  heading: 'What to compare before choosing a country',
  points: [
    'Availability of your preferred course and qualification level',
    'Academic and English-language entry requirements',
    'Tuition fees, living expenses and financial planning',
    'Application timelines and current student visa requirements',
    'Accommodation, climate, language and cultural environment',
    'Recognition, licensing or professional requirements for regulated courses',
    'Current rules affecting work rights, dependants or post-study options',
  ],
  disclaimer: 'Country information and immigration rules can change. Destination pages should be reviewed and updated regularly using official sources.',
};

export const allDestinations: Destination[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    region: 'Asia & Pacific',
    description: 'Explore diploma, undergraduate, postgraduate and progression pathways in a highly connected Asian education hub. Our Singapore-based team can help you understand available institutions, programme options and local application considerations.',
    isFeatured: true,
  },
  {
    id: 'australia',
    name: 'Australia',
    region: 'Asia & Pacific',
    description: 'Compare international programmes across a wide range of disciplines and qualification levels. We help students review course suitability, entry requirements, costs and the application process.',
    isFeatured: true,
  },
  {
    id: 'canada',
    name: 'Canada',
    region: 'North America',
    description: 'Explore available university and college pathways while carefully reviewing current institution policies, visa requirements and financial considerations for international students.',
    isFeatured: true,
  },
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    region: 'Europe',
    description: 'Consider foundation, undergraduate and postgraduate programmes across diverse disciplines. We help you understand academic entry routes, programme duration and application requirements.',
    isFeatured: true,
  },
  {
    id: 'united-states',
    name: 'United States',
    region: 'North America',
    description: 'Explore a broad range of institutions and programmes while comparing admissions requirements, testing expectations, funding considerations and current visa procedures.',
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    region: 'Asia & Pacific',
    description: 'Review study options in universities and other eligible institutions, with attention to programme fit, entry conditions, costs and the current international student process.',
  },
  {
    id: 'united-arab-emirates',
    name: 'United Arab Emirates',
    region: 'Middle East',
    description: 'Explore international and regional education options in the UAE, including programmes offered by local institutions and international branch campuses.',
    isFeatured: true,
  },
  {
    id: 'portugal',
    name: 'Portugal',
    region: 'Europe',
    description: 'Consider selected English-taught and local-language programmes, while reviewing institution recognition, entry requirements, costs and visa documentation.',
  },
  {
    id: 'latvia',
    name: 'Latvia',
    region: 'Europe',
    description: 'Explore available programmes and institutions in Latvia, with guidance on academic eligibility, application documents and practical planning.',
  },
  {
    id: 'lithuania',
    name: 'Lithuania',
    region: 'Europe',
    description: 'Review suitable international study pathways and compare programme content, admission requirements, tuition and living considerations.',
  },
  {
    id: 'czech-republic',
    name: 'Czech Republic',
    region: 'Europe',
    description: 'Explore programme opportunities while considering language of instruction, academic requirements, costs and current student visa procedures.',
  },
  {
    id: 'france',
    name: 'France',
    region: 'Europe',
    description: 'Compare programmes across business, arts, hospitality, engineering and other fields, including English-taught options where available.',
  },
  {
    id: 'italy',
    name: 'Italy',
    region: 'Europe',
    description: 'Explore international study opportunities in areas such as design, architecture, business, engineering, arts and other disciplines, subject to institution requirements.',
  },
  {
    id: 'germany',
    name: 'Germany',
    region: 'Europe',
    description: 'Review available public and private institution pathways, programme language, academic eligibility, financial requirements and current visa conditions.',
  },
  {
    id: 'norway',
    name: 'Norway',
    region: 'Europe',
    description: 'Explore selected study opportunities while carefully checking programme availability, tuition policies, living costs and entry requirements.',
  },
  {
    id: 'ukraine',
    name: 'Ukraine',
    region: 'Europe',
    description: 'Programme availability, delivery mode, travel conditions, safety guidance and visa requirements must be assessed carefully using current official information before any application is recommended.',
    caution: 'Special Assessment Required: Current safety, operational mode, and official travel advisories apply.',
  },
];

export const howWeHelpCompareDestinations: StepItem[] = [
  {
    number: 1,
    title: 'Profile & qualification review',
    description: 'Identify the courses and qualification levels relevant to your profile.',
  },
  {
    number: 2,
    title: 'Country matching',
    description: 'Compare countries where those programmes are available.',
  },
  {
    number: 3,
    title: 'Requirements & cost evaluation',
    description: 'Review entry requirements, estimated costs and application timelines.',
  },
  {
    number: 4,
    title: 'Visa & document analysis',
    description: 'Discuss current visa-related considerations and document requirements.',
  },
  {
    number: 5,
    title: 'Target shortlisting',
    description: 'Shortlist options for institution-level research and application.',
  },
];

export const destinationFaqsData: FaqItem[] = [
  {
    question: 'Which is the best country for international students?',
    answer: 'There is no single best country for everyone. The right option depends on your course, academic profile, budget, language preference, personal goals and current regulations.',
  },
  {
    question: 'Can I apply to more than one country?',
    answer: 'Yes, depending on your profile, budget and timeline. A balanced application plan may include options across more than one destination.',
  },
  {
    question: 'Will I be allowed to work during or after my studies?',
    answer: 'Work rights and post-study options vary by country, programme and immigration status and may change. Always rely on current official government information before making a decision.',
  },
  {
    question: 'How do I estimate the total cost of studying abroad?',
    answer: 'Consider tuition, application fees, visa costs, insurance, accommodation, food, transport, travel, deposits and emergency funds. We can help you build a planning checklist.',
  },
];

export const destinationsFinalCtaData = {
  heading: 'Compare destinations with a clearer understanding of the trade-offs.',
  body: 'Tell us your preferred course, qualifications, budget and intake. Our team will help you identify destinations worth exploring further.',
  cta: { label: 'Book a Destination Consultation', href: '/contact-us#student-enquiry' },
};
