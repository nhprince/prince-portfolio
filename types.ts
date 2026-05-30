export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  github?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Other';
  level: number; // 0-100
}

export interface NavItem {
  label: string;
  href: string;
}
