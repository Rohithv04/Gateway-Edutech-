import { Destination, FaqItem, StepItem } from '@/types';

export const destinationsHeroData = {
  eyebrow: 'EXPLORE GLOBAL STUDY DESTINATIONS',
  title: 'Choose a Study Destination That Matches Your Academic and Practical Needs',
  body: 'Choosing a study destination depends on course availability, academic entry criteria, tuition costs, visa policies, and personal goals. We help you compare global destinations objectively before applying.',
  cta: { label: 'Get Destination Guidance', href: '#destinations-explorer' },
};

export const destinationComparisonChecklist = {
  heading: 'What to compare before choosing a country',
  points: [
    'Availability of your target course and degree level',
    'Academic and English-language prerequisites',
    'Tuition fees, living expenses, and overall budget',
    'Application timelines and current student visa rules',
    'Accommodation, climate, and campus environment',
    'Professional accreditation for regulated fields (e.g., medicine)',
    'Post-study opportunities and current immigration guidelines',
  ],
  disclaimer: 'Country information and immigration rules can change. Destination pages should be reviewed and updated regularly using official sources.',
};

export const allDestinations: Destination[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    region: 'Asia & Pacific',
    description: 'Global Asian education hub offering accredited diplomas, undergraduate and master’s degrees, and academic progression pathways.',
    isFeatured: true,
  },
  {
    id: 'australia',
    name: 'Australia',
    region: 'Asia & Pacific',
    description: 'High-ranking universities with diverse academic disciplines, multiple intakes, and transparent admission pathways.',
    isFeatured: true,
  },
  {
    id: 'canada',
    name: 'Canada',
    region: 'North America',
    description: 'World-class university and college programmes known for research excellence, co-op opportunities, and international student support.',
    isFeatured: true,
  },
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    region: 'Europe',
    description: 'Prestigious higher education institutions offering 3-year undergraduate and 1-year master’s degrees across all fields.',
    isFeatured: true,
  },
  {
    id: 'united-states',
    name: 'United States',
    region: 'North America',
    description: 'Extensive campus choices, flexible curriculum options, cutting-edge research, and diverse campus communities.',
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    region: 'Asia & Pacific',
    description: 'Practical, industry-focused qualifications in a welcoming, high-quality international learning environment.',
  },
  {
    id: 'united-arab-emirates',
    name: 'United Arab Emirates',
    region: 'Middle East',
    description: 'Rapidly growing regional education hub featuring accredited international branch campuses and global faculties.',
    isFeatured: true,
  },
  {
    id: 'latvia',
    name: 'Latvia',
    region: 'Europe',
    description: 'Recognised European degrees in medicine, engineering, business, and IT with accessible tuition and living costs.',
  },
  {
    id: 'lithuania',
    name: 'Lithuania',
    region: 'Europe',
    description: 'Modern European university education offering strong STEM, biomedical, and business programmes taught in English.',
  },
  {
    id: 'czech-republic',
    name: 'Czech Republic',
    region: 'Europe',
    description: 'Historic universities offering high-quality English-taught degrees in medicine, technology, and humanities.',
  },
  {
    id: 'france',
    name: 'France',
    region: 'Europe',
    description: 'Global leader in business, luxury management, culinary arts, design, and engineering education.',
  },
  {
    id: 'italy',
    name: 'Italy',
    region: 'Europe',
    description: 'Renowned academic excellence in design, fashion, engineering, and international business.',
  },
  {
    id: 'germany',
    name: 'Germany',
    region: 'Europe',
    description: 'Tuition-free or low-cost higher education with world-leading engineering, technology, and applied sciences programmes.',
  },
  {
    id: 'norway',
    name: 'Norway',
    region: 'Europe',
    description: 'High standard of education with specialized English-taught master’s programmes and strong research facilities.',
  },
];

export const howWeHelpCompareDestinations: StepItem[] = [
  {
    number: 1,
    title: 'Profile Review',
    description: 'Match your qualifications with eligible degrees and institutions.',
  },
  {
    number: 2,
    title: 'Country Matching',
    description: 'Identify countries offering your target programme and language of study.',
  },
  {
    number: 3,
    title: 'Cost & Requirements',
    description: 'Compare tuition fees, living costs, prerequisites, and intake calendars.',
  },
  {
    number: 4,
    title: 'Visa Analysis',
    description: 'Review current student visa requirements and financial proof guidelines.',
  },
  {
    number: 5,
    title: 'Target Shortlisting',
    description: 'Finalise target universities and structure your application roadmap.',
  },
];

export const destinationFaqsData: FaqItem[] = [
  {
    question: 'Which is the best country for international students?',
    answer: 'There is no single best country for everyone. The best fit depends on your chosen field, budget, language preference, career goals, and current visa policies.',
  },
  {
    question: 'Can I apply to more than one country?',
    answer: 'Yes. Applying to multiple destinations provides broader study choices and helps hedge against visa and intake timeline differences.',
  },
  {
    question: 'Will I be allowed to work during or after my studies?',
    answer: 'Part-time work permissions and post-study work rights vary by country and degree level. Always refer to current official government guidelines.',
  },
  {
    question: 'How do I estimate the total cost of studying abroad?',
    answer: 'Include tuition fees, student visa costs, health insurance, housing, groceries, local transport, and emergency funds. We help you build a complete budget checklist.',
  },
];

export const destinationsFinalCtaData = {
  heading: 'Compare destinations with a clearer understanding of the trade-offs.',
  body: 'Connect with our Singapore team to evaluate study destinations, compare entry requirements, and plan your application timeline.',
  cta: { label: 'Book a Destination Consultation', href: '/contact-us#student-enquiry' },
};
