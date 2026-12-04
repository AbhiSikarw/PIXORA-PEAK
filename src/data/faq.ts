export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Services & Capabilities',
    question: 'What software and digital services does PIXORAPEAK PRIVATE LIMITED provide?',
    answer:
      'We deliver Custom Software Development, Web Development, Mobile App Development (iOS & Android), UI/UX Design, Cloud Solutions (AWS, Azure, Google Cloud), AI & Automation, API Development & Integration, and IT Consulting.',
  },
  {
    category: 'Process & Delivery',
    question: 'How does your four-stage development process work?',
    answer:
      'Every project follows four clear stages: Discover (business goals, requirements, and architecture), Design (wireframes, design system, and interactive prototypes), Develop (clean, secure, scalable code), and Deliver (QA testing, cloud deployment, and ongoing post-launch support).',
  },
  {
    category: 'Engagement & Pricing',
    question: 'How can we request a project quote or technical consultation?',
    answer:
      'You can submit an inquiry through our Contact section, email us at pixorapeakpvtltdggn@gmail.com, or call +91 74282 17776. Once we understand your scope and timeline, we provide a transparent proposal and architecture plan.',
  },
  {
    category: 'Technology & Security',
    question: 'How do you choose the right technology stack and ensure security?',
    answer:
      'We recommend proven technologies—such as React.js, Next.js, TypeScript, Node.js, Python, Java, PostgreSQL, MongoDB, Docker, and major cloud providers—based on your scalability, maintainability, and budget needs, with security built into APIs, authentication, and deployment.',
  },
  {
    category: 'Ownership & Confidentiality',
    question: 'Do clients retain ownership of their custom software and source code?',
    answer:
      'Yes. Specific intellectual property ownership, confidentiality/NDA protections, milestones, and deliverables are clearly defined in each executed client agreement and Statement of Work.',
  },
  {
    category: 'Location & Support',
    question: 'Where is PIXORAPEAK PRIVATE LIMITED located, and do you work with remote clients?',
    answer:
      'Our Registered Office and Branch Office are located at 317A, Tower B, Spaze-1, Tech Park, Gurgaon, Haryana, India – 122018. We collaborate with clients both locally in Gurugram/NCR and remotely across India and internationally.',
  },
];
