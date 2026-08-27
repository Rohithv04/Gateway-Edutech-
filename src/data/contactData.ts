import { FaqItem, StepItem } from '@/types';

export const contactHeroData = {
  eyebrow: 'CONTACT GATEWAY EDUTECH SEA',
  title: 'Tell Us Where You Are in Your Education Journey',
  body: 'Whether you are selecting a course, comparing countries, preparing an application, or exploring an agent partnership, connect with our Singapore team for personalized guidance.',
};

export const confirmedContactInfo = {
  location: 'Singapore',
  primaryPhone: '(+65) 9021 6575',
  studentEmail: 'contact@gatewayedutechsea.com',
  adminEmail: 'admin@gatewayedutechsea.com',
  responseNotice: 'We aim to respond as soon as possible during business hours.',
};

export const studentEnquiryIntro = {
  heading: 'Planning to study abroad? Start with your profile.',
  body: 'Submit your academic background, target course, destination, and intake timeline. Our advisors will review your profile and reach out with tailored next steps.',
  successMessage: 'Thank you. Your enquiry has been received. Our team will review the information and contact you using the details provided.',
};

export const partnerEnquiryIntro = {
  heading: 'Interested in working with Gateway Edutech SEA?',
  body: 'Education agents, schools, and institutions can contact us to discuss student recruitment, application coordination, or immersion programmes.',
  successMessage: 'Thank you for contacting Gateway Edutech SEA. Our team will review your organisation and partnership enquiry and respond using the contact details provided.',
};

export const postEnquirySteps: StepItem[] = [
  {
    number: 1,
    title: 'Information Review',
    description: 'Our advisory team reviews your submitted details.',
  },
  {
    number: 2,
    title: 'Initial Contact',
    description: 'An advisor connects with you to discuss your study goals.',
  },
  {
    number: 3,
    title: 'Document Assessment',
    description: 'We review academic transcripts to confirm pathway eligibility.',
  },
  {
    number: 4,
    title: 'Action Roadmap',
    description: 'Receive an actionable plan for admissions or partnership next steps.',
  },
];

export const contactFaqsData: FaqItem[] = [
  {
    question: 'Do I need to send documents before speaking with an advisor?',
    answer: 'You can start with a general enquiry. Providing academic transcripts early helps us offer specific, tailored programme advice.',
  },
  {
    question: 'Can parents contact Gateway Edutech SEA on behalf of a student?',
    answer: 'Yes. Parents are welcome to enquire, and students are encouraged to join consultations to align on academic goals.',
  },
  {
    question: 'How quickly will the team respond?',
    answer: 'We typically respond within one business day during operating hours.',
  },
  {
    question: 'Can education agents submit multiple student profiles?',
    answer: 'Yes. Education partners can coordinate batch applications following agreed data-protection and compliance procedures.',
  },
];
