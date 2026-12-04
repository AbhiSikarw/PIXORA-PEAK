export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | 'Code2'
    | 'Globe'
    | 'Smartphone'
    | 'Palette'
    | 'Cloud'
    | 'BrainCircuit'
    | 'Workflow'
    | 'Compass';
  highlights: string[];
}

export interface TechCategory {
  category: string;
  subtitle: string;
  items: {
    name: string;
    badge: string;
  }[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  architectureNotes: string;
  isExample: true;
}

export interface StrengthItem {
  title: string;
  description: string;
  iconName:
    | 'Cpu'
    | 'TrendingUp'
    | 'ShieldCheck'
    | 'Lock'
    | 'MessageSquare'
    | 'Clock';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'Developing scalable, secure, and customized software solutions designed around business requirements.',
    image: '/images/service-software-real.jpg',
    imageAlt: 'Custom software engineering modular architectural blocks',
    iconName: 'Code2',
    highlights: [
      'Domain-driven system architecture',
      'Enterprise ERP & internal tools',
      'Long-term maintainability & clean code',
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Creating responsive, fast, modern, and SEO-friendly websites and web applications.',
    image: '/images/service-web-real.jpg',
    imageAlt: 'Modern web development workstation and browser architecture',
    iconName: 'Globe',
    highlights: [
      'High-speed React & Next.js apps',
      'Technical SEO & Core Web Vitals',
      'Accessible cross-device interfaces',
    ],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Building user-friendly mobile applications for Android and iOS.',
    image: '/images/service-mobile-real.jpg',
    imageAlt: 'Minimalist smartphone displaying clean mobile interface cards',
    iconName: 'Smartphone',
    highlights: [
      'Cross-platform React Native & Flutter',
      'Smooth offline-resilient UX',
      'App Store & Play Store readiness',
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Designing intuitive interfaces and meaningful digital experiences.',
    image: '/images/service-uiux-real.jpg',
    imageAlt: 'Editorial UI/UX design studio desk with tactile swatches and wireframe tablet',
    iconName: 'Palette',
    highlights: [
      'Design systems & component tokens',
      'Interactive Figma prototypes',
      'Usability-first product flows',
    ],
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    description:
      'Cloud infrastructure, deployment, hosting, scalability, and optimization.',
    image: '/images/service-cloud-real.jpg',
    imageAlt: 'Ascending frosted glass cloud server nodes in warm architectural studio light',
    iconName: 'Cloud',
    highlights: [
      'AWS, Azure & Google Cloud setup',
      'Containerization & CI/CD pipelines',
      'Cost optimization & high availability',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description:
      'Developing intelligent applications and automating business processes.',
    image: '/images/service-ai-real.jpg',
    imageAlt: 'Geometric neural prism representing AI and intelligent workflow automation',
    iconName: 'BrainCircuit',
    highlights: [
      'AI-assisted workflow automation',
      'Document & data intelligence',
      'LLM integrations with guardrails',
    ],
  },
  {
    id: 'api-integration',
    title: 'API Development & Integration',
    description:
      'Creating REST APIs and connecting third-party services and business systems.',
    image: '/images/service-api-real.jpg',
    imageAlt: 'Interlocking brushed gold and charcoal API data connectors',
    iconName: 'Workflow',
    highlights: [
      'RESTful & webhook architectures',
      'Payment, CRM & ERP integrations',
      'Versioned documentation & rate safety',
    ],
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting',
    description:
      'Helping businesses choose the right technology, architecture, and digital strategy.',
    image: '/images/service-consulting-real.jpg',
    imageAlt: 'Executive IT consulting strategy workspace with architectural plans',
    iconName: 'Compass',
    highlights: [
      'Technology stack & vendor advisory',
      'Architecture audits & roadmaps',
      'Digital transformation planning',
    ],
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: 'Frontend Development',
    subtitle: 'Responsive, accessible & high-velocity user interfaces',
    items: [
      { name: 'React.js', badge: 'Re' },
      { name: 'Next.js', badge: 'Nx' },
      { name: 'JavaScript', badge: 'JS' },
      { name: 'TypeScript', badge: 'TS' },
      { name: 'HTML5', badge: 'H5' },
      { name: 'CSS3', badge: 'C3' },
      { name: 'Tailwind CSS', badge: 'Tw' },
    ],
  },
  {
    category: 'Backend Development',
    subtitle: 'Resilient APIs, business logic & service orchestration',
    items: [
      { name: 'Node.js', badge: 'Nd' },
      { name: 'Express.js', badge: 'Ex' },
      { name: 'Python', badge: 'Py' },
      { name: 'Java', badge: 'Jv' },
      { name: 'REST APIs', badge: 'API' },
    ],
  },
  {
    category: 'Database',
    subtitle: 'Structured, document & real-time data persistence',
    items: [
      { name: 'MongoDB', badge: 'Mg' },
      { name: 'PostgreSQL', badge: 'Pg' },
      { name: 'MySQL', badge: 'My' },
      { name: 'Firebase', badge: 'Fb' },
    ],
  },
  {
    category: 'Mobile Development',
    subtitle: 'Cross-platform native experiences for iOS & Android',
    items: [
      { name: 'React Native', badge: 'RN' },
      { name: 'Flutter', badge: 'Fl' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    subtitle: 'Automated delivery, containers & resilient infrastructure',
    items: [
      { name: 'AWS', badge: 'AWS' },
      { name: 'Microsoft Azure', badge: 'Az' },
      { name: 'Google Cloud', badge: 'GCP' },
      { name: 'Docker', badge: 'Dk' },
      { name: 'Git', badge: 'Git' },
      { name: 'GitHub', badge: 'GH' },
      { name: 'CI/CD', badge: 'CI' },
    ],
  },
  {
    category: 'Design & Development Tools',
    subtitle: 'Precision product design, testing & engineering workflows',
    items: [
      { name: 'Figma', badge: 'Fg' },
      { name: 'Adobe XD', badge: 'XD' },
      { name: 'Postman', badge: 'Pm' },
      { name: 'Visual Studio Code', badge: 'VS' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover',
    description:
      'Understand business goals, user needs, and project requirements.',
    deliverables: ['Requirement Scope', 'System Architecture', 'Project Roadmap'],
  },
  {
    stepNumber: '02',
    title: 'Design',
    description:
      'Create user-focused designs, wireframes, and prototypes.',
    deliverables: ['UX Wireframes', 'Design System', 'Interactive Prototype'],
  },
  {
    stepNumber: '03',
    title: 'Develop',
    description:
      'Build scalable, secure, and reliable digital solutions.',
    deliverables: ['Clean Codebase', 'API & Data Layer', 'Security Hardening'],
  },
  {
    stepNumber: '04',
    title: 'Deliver',
    description:
      'Test, deploy, and provide ongoing support.',
    deliverables: ['QA & Load Testing', 'Cloud Deployment', 'Ongoing Support'],
  },
];

export const PORTFOLIO_EXAMPLES: ProjectItem[] = [
  {
    id: 'corporate-website',
    category: 'Example Showcase',
    title: 'Corporate Website',
    description:
      'An executive enterprise web presence engineered with editorial typography, fast static generation, and structured lead capture.',
    image: '/images/portfolio-corporate.jpg',
    imageAlt: 'Corporate website showcase concept in cream and charcoal tones',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    architectureNotes:
      'Demonstrates PIXORAPEAK’s capability for high-trust B2B corporate portals with accessible navigation, structured metadata, and sub-second page transitions.',
    isExample: true,
  },
  {
    id: 'saas-dashboard',
    category: 'Example Showcase',
    title: 'SaaS Dashboard',
    description:
      'A multi-tenant operational analytics workspace featuring role-based views, live KPI telemetry, and modular reporting.',
    image: '/images/portfolio-saas-real.jpg',
    imageAlt: 'SaaS analytics dashboard interface concept',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    architectureNotes:
      'Built to illustrate scalable SaaS product foundations with tenant isolation, responsive data tables, and clean audit logging.',
    isExample: true,
  },
  {
    id: 'ecommerce-platform',
    category: 'Example Showcase',
    title: 'E-commerce Platform',
    description:
      'A modern digital storefront concept with curated catalog filtering, cart state synchronization, and checkout API integration.',
    image: '/images/portfolio-ecommerce-real.jpg',
    imageAlt: 'Minimalist e-commerce storefront concept',
    tags: ['Next.js', 'Express.js', 'MongoDB', 'AWS'],
    architectureNotes:
      'Showcases headless commerce architecture designed for fast product discovery, inventory sync, and reliable payment gateway hooks.',
    isExample: true,
  },
  {
    id: 'mobile-application',
    category: 'Example Showcase',
    title: 'Mobile Application',
    description:
      'A cross-platform iOS and Android companion application with intuitive onboarding, push notifications, and secure session handling.',
    image: '/images/portfolio-mobile-real.jpg',
    imageAlt: 'Dual mobile application interface concept',
    tags: ['React Native', 'Flutter', 'Firebase', 'REST APIs'],
    architectureNotes:
      'Illustrates mobile-first engineering with smooth gesture navigation, offline caching, and unified API communication.',
    isExample: true,
  },
  {
    id: 'crm-management-system',
    category: 'Example Showcase',
    title: 'CRM or Management System',
    description:
      'An internal operations and client pipeline suite for tracking leads, assignments, milestones, and team accountability.',
    image: '/images/portfolio-crm-real.jpg',
    imageAlt: 'Enterprise CRM pipeline and workflow management concept',
    tags: ['React.js', 'Python', 'PostgreSQL', 'Docker'],
    architectureNotes:
      'Demonstrates structured workflow state machines, permission controls, and automated status notifications for growing teams.',
    isExample: true,
  },
  {
    id: 'ai-powered-application',
    category: 'Example Showcase',
    title: 'AI-Powered Application',
    description:
      'An intelligent workspace that automates document summarization, classification, and natural-language insights for teams.',
    image: '/images/portfolio-ai-real.jpg',
    imageAlt: 'AI-powered intelligent workspace interface concept',
    tags: ['Python', 'React.js', 'Cloud AI', 'CI/CD'],
    architectureNotes:
      'Highlights PIXORAPEAK’s approach to practical AI integration—combining structured prompts, retrieval pipelines, and human-in-the-loop review.',
    isExample: true,
  },
];

export const WHY_CHOOSE_ITEMS: StrengthItem[] = [
  {
    title: 'Modern Technology',
    description:
      'Proven frameworks and cloud-native engineering practices chosen for longevity rather than short-lived hype.',
    iconName: 'Cpu',
  },
  {
    title: 'Scalable Solutions',
    description:
      'Modular architectures engineered to handle growing user loads, data volume, and new business capabilities.',
    iconName: 'TrendingUp',
  },
  {
    title: 'Quality Development',
    description:
      'Clean, maintainable codebases backed by thorough review, automated checks, and responsive design standards.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Secure Architecture',
    description:
      'Security-first design across authentication, data transport, API boundaries, and cloud infrastructure.',
    iconName: 'Lock',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear milestones, honest technical guidance, and direct collaboration with our engineering leadership.',
    iconName: 'MessageSquare',
  },
  {
    title: 'Reliable Delivery',
    description:
      'Disciplined execution from discovery through deployment, ensuring predictable timelines and post-launch support.',
    iconName: 'Clock',
  },
];
