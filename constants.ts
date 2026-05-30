import { Project, Service, Skill, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Language', level: 95 },
  { name: 'C', category: 'Language', level: 90 },
  { name: 'JavaScript/TypeScript', category: 'Language', level: 90 },
  { name: 'PHP', category: 'Language', level: 80 },
  { name: 'Django', category: 'Framework', level: 92 },
  { name: 'React', category: 'Framework', level: 88 },
  { name: 'Node.js', category: 'Framework', level: 85 },
  { name: 'Flutter', category: 'Framework', level: 75 },
  { name: 'HTML/CSS', category: 'Language', level: 95 },
  { name: 'Godot Engine', category: 'Tool', level: 80 },
  { name: 'System Integration', category: 'Other', level: 85 },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Full-stack web applications built with modern technologies like React, Django, and Node.js. Scalable, secure, and responsive.',
    icon: 'Globe',
  },
  {
    id: '2',
    title: 'Software Development',
    description: 'Custom desktop applications and software solutions tailored to business needs using Python, C, and robust architectures.',
    icon: 'Monitor',
  },
  {
    id: '3',
    title: 'Automation & Integrations',
    description: 'Workflow automation, third-party integrations, and custom tooling to streamline processes and improve reliability across systems.',
    icon: 'Bot',
  },
  {
    id: '4',
    title: 'Game Development',
    description: 'Interactive simulations and games developed using Godot Engine, focusing on performance and immersive mechanics.',
    icon: 'Gamepad2',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Smart Library System',
    description: 'A comprehensive college library management system featuring student tracking, book inventory, fine calculation, and automated alerts. Demo Credentials: admin / password123',
    tags: ['Django', 'Python', 'PostgreSQL', 'Bootstrap'],
    imageUrl: 'https://picsum.photos/id/24/800/600',
    link: 'https://gssclibrary.nhprince.dpdns.org/',
    github: 'https://github.com/nhprince'
  },
  {
    id: '2',
    title: 'Charity Org Platform',
    description: 'A dynamic website for a charity organization including a secure donation gateway, event management, and a custom admin panel for content updates.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    imageUrl: 'https://picsum.photos/id/48/800/600',
    link: '#',
    github: 'https://github.com/nhprince'
  },
  {
    id: '3',
    title: 'Content Writing Suite',
    description: 'A SaaS tool for managing marketing copy and blog drafts with templates, tone presets, and multi-language editing workflows.',
    tags: ['Python', 'Flask', 'React', 'PostgreSQL'],
    imageUrl: 'https://picsum.photos/id/60/800/600',
    link: '#',
    github: 'https://github.com/nhprince'
  },
  {
    id: '4',
    title: 'Modern POS Software',
    description: 'A fully functional modern POS software suitable for Bangladeshi and global shops, featuring real-time inventory, sales analytics, and multi-branch support.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://lenden.nhprince.dpdns.org/',
    github: 'https://github.com/nhprince'
  },
];
