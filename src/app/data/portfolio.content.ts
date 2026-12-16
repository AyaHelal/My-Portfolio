export type ProjectTheme = 'meetza' | 'qwizzy' | 'tasknest' | 'clinic management' | 'applytrack';
export type SkillColor = 'mint' | 'yellow' | 'peach' | 'blue' | 'shop';

export interface Project {
  number: string;
  name: string;
  type: string;
  description: string;
  stack: string[];
  role: string;
  theme: ProjectTheme;
  image: string;
  problem: string;
  solution: string;
  challenges: string;
  learned: string;

  liveUrl?: string;
  githubUrls?: {
    label: string;
    url: string;
  }[];
}

export interface SkillGroup {
  icon: 'code-2' | 'layers-3' | 'database' | 'wrench' | 'shopping-cart';
  label: string;
  color: SkillColor;
  skills: string[];
}

export interface Certification {
  badge: string;
  badgeClass?: string;
  title: string;
  meta: string;
  link: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export const personal = {
  name: 'Aya Helal',
  role: 'Front-End Developer & Shopify Developer',
  stackLine: 'Angular · React · Next.js · Shopify · Liquid · TypeScript · JavaScript · Tailwind CSS · Bootstrap',
  availability: 'Available for meaningful work',
  intro:
    'Building responsive and user-focused web applications and e-commerce experiences with Angular, React, Next.js, TypeScript and Shopify',
  about:
    "I'm a Computer Science graduate and Front-End Developer & Shopify Developer passionate about building responsive, user-friendly web applications and e-commerce experiences. I work with React, Angular, Next.js, TypeScript and JavaScript to create modern web applications. I'm also gaining hands-on experience in Shopify theme development, using Liquid to customize storefronts and translate Figma designs into responsive e-commerce experiences. Beyond development, I'm interested in UI/UX design and Conversion Rate Optimization (CRO). I've been expanding my understanding of user behavior and how thoughtful design and data-driven improvements can help e-commerce websites increase conversions and deliver better user experiences.",
  location: 'Cairo, Egypt',
  education: 'B.Sc. in Computer Science',
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'Meetza',
    type: 'AI Video Conferencing Platform',
    description:
      'AI-powered video conferencing with real-time meetings, messaging, and screen sharing.',
    stack: ['React', 'WebRTC', 'Socket.IO', 'REST APIs', 'Bootstrap' , 'Jira' , 'Agile Scrum'],
    role: 'Frontend Developer · Project Manager',
    theme: 'meetza',
    image: '/projects/meetza.png',
    problem:
      'Remote teams needed a focused space to meet, communicate, and share context without stitching several tools together.',
    solution:
      'A real-time collaboration platform that brings video calls, instant messaging, screen sharing, and meeting flows into one clear experience.',
    challenges:
      'Keeping meeting states predictable while synchronizing media, chat, and responsive interfaces across more than 20 screens.',
    learned:
      'How thoughtful state boundaries and clear ownership make complex real-time products easier to build and explain.',
    githubUrls: [
    {
      label: 'MEETZA',
      url: 'https://github.com/AyaHelal/Meetza-front-end',
    },
    {
      label: 'ADMIN',
      url: 'https://github.com/AyaHelal/Meetza-front-end-Admin',
    },
    {
      label: 'BACKEND',
      url: 'https://github.com/ShahdSaed/Meetza-Backend',
    },
  ],
  },
  {
    number: '02',
    name: 'Qwizzy',
    type: 'Interactive Quiz Platform',
    description:
      'An online quiz platform with instant result generation and a responsive user interface.',
    stack: ['React', 'Bootstrap', 'REST APIs' , 'Jira' , 'Agile Scrum' , 'SOLID Principles'],
    role: 'Project Manager · Frontend Developer',
    theme: 'qwizzy',
    image: '/projects/qwizzy.png',
    problem:
      'Quiz experiences can feel slow and confusing when users cannot understand their progress or results immediately.',
    solution:
      'A simple, responsive flow that keeps questions readable, actions obvious, and results available as soon as the quiz ends.',
    challenges:
      'Designing flexible question states and feedback patterns that work consistently across screen sizes.',
    learned:
      'How much clarity comes from reducing friction in the small moments between one answer and the next.',
    liveUrl:
      'https://qwizzy-front-end.vercel.app/',
    githubUrls: [
  {
    label: 'FRONTEND',
    url: 'https://github.com/faridaemadibrahim/Qwizzy-Front-End',
  },
  {
    label: 'BACKEND',
    url: 'https://github.com/ShahdSaed/Qwizzy',
  }
  ],
  },
  {
    number: '03',
    name: 'TaskNest',
    type: 'Task Management Application',
    description:
      'Task management with authentication, CRUD operations, analytics, and user profiles.',
    stack: ['Angular 21', 'TypeScript', 'Supabase', 'Tailwind CSS' , 'Angular Signals'],
    role: 'Frontend Developer',
    theme: 'tasknest',
    image: '/projects/tasknest.png',
    problem:
      'Personal productivity tools often bury the next action inside noisy dashboards and complicated workflows.',
    solution:
      'A calm task space with clear ownership, protected routes, useful analytics, and fast CRUD interactions.',
    challenges:
      'Building a scalable Angular structure with lazy loading, route guards, and Signals while keeping the interface approachable.',
    learned:
      "How Angular's architecture and Signals can create a strong foundation for products that grow beyond a prototype.",
    liveUrl:
    'https://task-nest-sand.vercel.app/',
    githubUrls: [
  {
    label: 'REPO',
    url: 'https://github.com/AyaHelal/TaskNest',
  }
  ],
  },
  {
    number: '04',
    name: 'Clinic Management',
    type: 'Clinic Management System',
    description:
      'A clinical platform for patient tracking, real-time appointment scheduling, role-based authentication, and performance analytics.',
    stack: ['React', 'React Router', 'JavaScript', 'Bootstrap 5', 'JSON Server'],
    role: 'Frontend Developer',
    theme: 'clinic management',
    image: '/projects/clinic.png',
    problem:
      'Healthcare providers often struggle with scheduling conflicts, fragmented patient records, and inefficient administrative workflows.',
    solution:
      'A centralized clinic workspace featuring real-time appointment tracking, role-specific access (Admin, Doctor, Patient), and visual performance dashboards.',
    challenges:
      'Implementing role-based access control and state management for real-time schedule updates without performance bottlenecks.',
    learned:
      "How to structure scalable React applications using Context API for state management, Axios for REST APIs, and Chart.js for data visualization.",
    liveUrl:
      'https://ayahelal.github.io/clinic-management-system/',
    githubUrls: [
  {
    label: 'FRONTEND',
    url: 'https://github.com/AyaHelal/clinic-management-system',
  },
  {
    label: 'BACKEND',
    url: 'https://github.com/AyaHelal/clinic-backend',
  }
  ],
  },
  {
    number: '05',
    name: 'ApplyTrack',
    type: 'Job Application Tracking SaaS',
    description:
      'A full-stack SaaS application that helps job seekers organize and track their applications in one place.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'Clerk',
      'Server Actions',
      'Vercel',
    ],
    role: 'Full-Stack Developer',
    theme: 'applytrack',
    image: '/projects/ApplyTrack.webp',
    problem:
      'Job seekers often lose track of application progress, follow-ups, and important role details across scattered documents and inboxes.',
    solution:
      'A focused workspace for managing applications with authentication, CRUD operations, search, status tracking, dashboard statistics, and profile management.',
    challenges:
      'Designing secure user-specific data flows across Clerk authentication, Next.js Server Actions, Prisma, and PostgreSQL while keeping the dashboard responsive.',
    learned:
      'How full-stack patterns in Next.js can connect a reliable data layer with a focused, responsive product experience.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: 'code-2',
    label: 'Frontend',
    color: 'mint',
    skills: ['Angular', 'React.js', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    icon: 'layers-3',
    label: 'UI & Styling',
    color: 'yellow',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive UI', 'Design Systems'],
  },
  {
    icon: 'shopping-cart',
    label: 'Shopify & E-commerce',
    color: 'shop',
    skills: ['Shopify', 'Shopify Theme Development', 'Liquid', 'Theme Customization', 'E-commerce UX' , 'Conversion Rate Optimization (CRO)'],
  },
  {
    icon: 'database',
    label: 'State & Data',
    color: 'peach',
    skills: ['Redux', 'TanStack Query', 'RxJS', 'REST APIs'],
  },
  {
    icon: 'wrench',
    label: 'Tools',
    color: 'blue',
    skills: ['Git', 'GitHub', 'Postman', 'Jira', 'Figma'],
  },
];

export const experiences: Experience[] = [
  {
    role: 'Shopify Developer',
    company: 'Conversion Cart Agency',
    period: 'December 2026 – Present',
    responsibilities: [
      'Currently working as a Shopify Developer at Conversion Cart Agency, following three months of hands-on training.',
      'Experience in Shopify Theme Customization and Figma-to-Shopify implementation using Liquid, HTML, CSS, and JavaScript.',
      'Building and customizing responsive Shopify storefronts, working with theme sections, components, and existing theme structures.',
      'Familiar with Shopify Online Store 2.0, Liquid, custom sections, schema, and responsive design.',
    ],
  },
];

export const certifications: Certification[] = [
   {
    badge: 'SHOP',
    title: 'Frontend & Shopify Intern',
    meta: 'Conversion Cart Agency · September 2026 – December 2026',
    link: '#'
  },
  {
    badge: 'ITI',
    title: 'React.js Summer Code Camp',
    meta: 'ITI · 120 Hours',
    link: 'https://drive.google.com/file/d/1n7S7_jHl00tWPn0CIMnHCBn8YKsJwEE3/view?usp=sharing'
  },
  {
    badge: 'SFC',
    badgeClass: 'cert-scrum',
    title: 'Scrum Fundamentals Certified',
    meta: 'Scrum Study · SFC™',
    link: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=1176594'
  },
  {
    badge: 'TS',
    title: 'TypeScript',
    meta: 'MaharaTech · ITI',
    link: 'https://maharatech.gov.eg/mod/customcert/view.php?id=8663&downloadown=1',
  },
];
