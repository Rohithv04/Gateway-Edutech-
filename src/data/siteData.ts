import { NavItem, ContactInfo } from '@/types';

export const siteConfig = {
  name: 'Gateway Edutech SEA',
  legalName: 'Gateway Edutech SEA Pte. Ltd.',
  shortDescription: 'Singapore-based international education consultancy providing profile-first guidance, course and destination matching, and structured application support for students and education partners.',
  domain: 'https://gatewayedutechsea.com',
  location: 'Singapore',
  contact: {
    location: 'Singapore',
    primaryPhone: '(+65) 9021 6575',
    studentEmail: 'contact@gatewayedutechsea.com',
    adminEmail: 'admin@gatewayedutechsea.com',
    responseNotice: 'We aim to respond as soon as possible during business hours.',
  } as ContactInfo,
  copyright: '© 2026 Gateway Edutech SEA. All rights reserved.',
};

export const mainNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Courses', href: '/popular-courses' },
  {
    label: 'Student Programmes',
    href: '/student-programmes',
    children: [
      {
        label: 'Study Destinations',
        href: '/study-abroad',
        description: 'Explore 14 global study destinations across Asia, Europe, Americas & Middle East',
      },
      {
        label: 'NUS SCALE Youth Programmes',
        href: '/nus-scale-youth-programmes',
        description: '8-day seasonal AI & Machine Learning youth programmes in Singapore',
      },
      {
        label: 'Student Services',
        href: '/study-services',
        description: 'Full-journey counselling, admissions, visa guidance & pre-departure support',
      },
    ],
  },
  { label: 'For Agents', href: '/contact-us#partner-enquiry' },
  { label: 'Contact', href: '/contact-us' },
];

export const footerLinks = {
  about: [
    { label: 'About Gateway Edutech SEA', href: '/about-us' },
    { label: 'Our Principles & Approach', href: '/about-us#principles' },
    { label: 'Who We Support', href: '/about-us#who-we-support' },
    { label: 'How Our Guidance Works', href: '/about-us#guidance-process' },
  ],
  courses: [
    { label: 'Hospitality & Hotel Management', href: '/popular-courses#hospitality-hotel-management' },
    { label: 'Engineering & Technology', href: '/popular-courses#engineering-technology' },
    { label: 'Health Sciences', href: '/popular-courses#health-sciences' },
    { label: 'Medicine', href: '/popular-courses#medicine' },
    { label: 'Arts, Humanities & Social Sciences', href: '/popular-courses#arts-humanities-social-sciences' },
    { label: 'Travel & Tourism', href: '/popular-courses#travel-tourism' },
    { label: 'Foundation & Pathway Programmes', href: '/popular-courses#foundation-pathway-programmes' },
    { label: 'View All Course Categories', href: '/popular-courses' },
  ],
  destinations: [
    { label: 'Study in Singapore', href: '/study-abroad#singapore' },
    { label: 'Study in Australia', href: '/study-abroad#australia' },
    { label: 'Study in Canada', href: '/study-abroad#canada' },
    { label: 'Study in United Kingdom', href: '/study-abroad#united-kingdom' },
    { label: 'Study in Europe', href: '/study-abroad#europe' },
    { label: 'Study in UAE', href: '/study-abroad#united-arab-emirates' },
    { label: 'Explore All Destinations', href: '/study-abroad' },
  ],
  services: [
    { label: 'Study Abroad Counselling', href: '/study-services#counselling' },
    { label: 'Admission Application Support', href: '/study-services#admission-support' },
    { label: 'Student Visa Guidance', href: '/study-services#visa-guidance' },
    { label: 'Scholarship Guidance', href: '/study-services#scholarship-guidance' },
    { label: 'Accommodation Support', href: '/study-services#accommodation' },
    { label: 'Singapore Immersion Programmes', href: '/study-services#immersion' },
  ],
  youthProgrammes: [
    { label: 'Summer AI & ML Applications', href: '/nus-scale-youth-programmes#summer-program' },
    { label: 'Winter AI & ML Fundamentals', href: '/nus-scale-youth-programmes#winter-program' },
    { label: '8-Day Learning Journey', href: '/nus-scale-youth-programmes#journey' },
    { label: 'Academic Delivery Details', href: '/nus-scale-youth-programmes#academic-statement' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};
