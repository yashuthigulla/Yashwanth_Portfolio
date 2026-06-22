export const profile = {
  name: 'Yashwanth Thigulla',
  fullName: 'Thigulla Yashwanth Goud',
  role: 'Software Development Engineer',
  location: ' Hyderabad ',
  email: 'yashwanthgoud1369@gmail.com',
  // Add only a public/business number with country code to show the WhatsApp quick-contact button.
  whatsappNumber: '919676556017',
  linkedin: 'https://www.linkedin.com/in/yashwanth1369',
  github: 'https://github.com/yashuthigulla',
  // To change the resume later, update this object and place the PDF in public/resume/.
  resume: {
    label: 'Resume',
    url: '/resume/Yashwanth_Resume.pdf',
    fileName: 'Yashwanth_Resume.pdf',
  },
  statement:
    'I build React interfaces, React Native screens, Python + DSA foundations, FastAPI backends, REST APIs, and MySQL-connected product workflows.',
};

export const skillGroups = [
  {
    title: 'Programming & CS Fundamentals',
    icon: 'layers',
    copy: 'Strong programming foundation with problem-solving, debugging, version control, and data structures and algorithms practice.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C', 'Java Basics', 'DSA', 'Debugging', 'Version Control'],
  },
  {
    title: 'Frontend & Mobile Development',
    icon: 'mobile',
    copy: 'Responsive, component-driven user interfaces for web and mobile using modern React tooling and clean UI implementation.',
    skills: ['React.js', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Responsive Design', 'API Integration'],
  },
  {
    title: 'Backend & API Engineering',
    icon: 'server',
    copy: 'Backend development with REST API design, authentication, authorization, structured data handling, and production-ready endpoint workflows.',
    skills: ['FastAPI', 'REST APIs', 'JWT Auth', 'RBAC', 'SQLAlchemy', 'Node.js', 'Authentication', 'Authorization'],
  },
  {
    title: 'Databases, Tools & Deployment',
    icon: 'database',
    copy: 'Relational database design, CRUD workflows, API testing, documentation tools, deployment platforms, and collaborative development practices.',
    skills: ['MySQL', 'Relational Design', 'Schema Design', 'CRUD', 'Git', 'GitHub', 'Postman', 'Swagger', 'Render', 'Railway', 'Vercel'],
  },
];

export const experience = [
  {
    role: 'Software Engineer Trainee',
    company: 'RM1 Coders Hub Software Solutions',
    location: 'Hyderabad, India',
    period: 'Sep 2025 - Mar 2026',
    summary:
      'Worked across responsive web apps, React Native mobile apps, REST API integration, Git workflows, and UI-to-code implementation.',
    highlights: [
      'Built 5+ responsive web applications using React.js, HTML5, CSS3, and reusable UI patterns.',
      'Developed 2 cross-platform mobile applications using React Native and shared code architecture.',
      'Designed and integrated RESTful APIs using C and .NET, improving backend communication speed.',
      'Converted 10+ UI designs into reusable React components for faster future development.',
    ],
  },
];
