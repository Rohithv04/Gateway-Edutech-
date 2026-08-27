export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface CourseCategory {
  id: string;
  name: string;
  description: string;
  commonAreas: string;
  iconName: string;
}

export interface Destination {
  id: string;
  name: string;
  region: 'Asia & Pacific' | 'Europe' | 'North America' | 'Middle East';
  description: string;
  caution?: string;
  isFeatured?: boolean;
  image?: string;
}

export interface StudentService {
  id: string;
  number: number;
  title: string;
  body: string;
  supportIncludes?: string[];
  commonOptions?: string[];
  disclaimer?: string;
  featuredSeasonal?: {
    summer: { title: string; desc: string };
    winter: { title: string; desc: string };
    academicExposure: string;
    culturalImmersion: string;
  };
  topics?: string[];
}

export interface ContactInfo {
  location: string;
  primaryPhone: string;
  studentEmail: string;
  adminEmail: string;
  responseNotice: string;
}
