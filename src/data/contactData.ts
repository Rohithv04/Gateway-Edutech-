import { FaqItem, StepItem } from '@/types';

export const contactHeroData = {
  eyebrow: 'CONTACT GATEWAY EDUTECH SEA',
  title: 'Tell Us Where You Are in Your Education Journey',
  body: 'Whether you are choosing a course, comparing destinations, preparing an application or exploring an education partnership, share your requirements with our Singapore team. We will review your enquiry and guide you towards the appropriate next step.',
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
  body: 'Complete the form with your academic background, preferred course, destination and intake. Providing accurate information will help our advisors understand your enquiry before contacting you.',
  successMessage: 'Thank you. Your enquiry has been received. Our team will review the information and contact you using the details provided.',
};

export const partnerEnquiryIntro = {
  heading: 'Interested in working with Gateway Edutech SEA?',
  body: 'Education agents, schools, colleges, training providers and institutions can contact us to discuss student pathways, application coordination, immersion programmes or other partnership opportunities.',
  successMessage: 'Thank you for contacting Gateway Edutech SEA. Our team will review your organisation and partnership enquiry and respond using the contact details provided.',
};

export const postEnquirySteps: StepItem[] = [
  {
    number: 1,
    title: 'Information Review',
    description: 'We review the information submitted through the form.',
  },
  {
    number: 2,
    title: 'Advisory Contact',
    description: 'A team member contacts you to clarify your study or partnership requirements.',
  },
  {
    number: 3,
    title: 'Document Coordination',
    description: 'For student enquiries, we may request academic documents before discussing suitable pathways.',
  },
  {
    number: 4,
    title: 'Partnership Evaluation',
    description: 'For agent or institutional enquiries, we may request organisation details and compliance information before proceeding.',
  },
];

export const contactFaqsData: FaqItem[] = [
  {
    question: 'Do I need to send documents before speaking with an advisor?',
    answer: 'You may begin with a general enquiry. However, academic documents help the team provide more relevant guidance during a detailed consultation.',
  },
  {
    question: 'Can parents contact Gateway Edutech SEA on behalf of a student?',
    answer: 'Yes. The student should still participate in the consultation and provide consent where personal information or documents are shared.',
  },
  {
    question: 'How quickly will the team respond?',
    answer: 'We aim to respond as soon as possible during business hours.',
  },
  {
    question: 'Can education agents submit multiple student profiles?',
    answer: 'Yes, subject to the agreed process, data-protection requirements and partnership review.',
  },
];
