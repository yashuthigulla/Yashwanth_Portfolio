// Add future projects here. Set liveLink to a deployed URL only when that project is actually live.
// Cards, filters, and project actions are generated from this array.
export const projects = [
  {
    title: 'RestaurantOS',
    description:
      'Built a full-stack restaurant management platform with role-based authentication, POS billing, financial analytics, expense tracking, and real-time dashboard insights for restaurant operations.',
    techStack: ['React.js', 'TypeScript', 'FastAPI', 'Python', 'MySQL', 'JWT', 'Tailwind CSS', 'Recharts'],
    thumbnail: 'from-ink via-orange to-teal',
    liveLink: 'https://restaurantosfrontend.vercel.app/',
    githubLink: 'https://github.com/yashuthigulla/RestaurantOS',
    category: 'Full Stack',
    slug: 'restaurantos',
    icon: 'utensils',
    metrics: [
      { value: '180+', label: 'Days of seeded business data' },
      { value: '2', label: 'Role-based user flows' },
      { value: '6+', label: 'Core modules built' },
    ],
  },
  {
    title: 'Responsive Product Interfaces',
    description:
      'Built responsive React and TypeScript interfaces from UI designs into reusable components with cleaner breakpoints, stronger consistency, and practical REST API integration thinking.',
    techStack: ['React.js', 'TypeScript', 'REST APIs', 'Responsive UI', 'Components'],
    thumbnail: 'from-ink via-plum to-teal',
    liveLink: null,
    githubLink: 'https://github.com/yashuthigulla',
    category: 'Web',
    slug: 'responsive-product-interfaces',
    icon: 'monitor',
    metrics: [
      { value: '30%', label: 'Fewer UI inconsistencies' },
      { value: '10+', label: 'Designs converted' },
      { value: '5+', label: 'Responsive app builds' },
    ],
  },
  // {
  //   title: 'Unified Mobile App Builds',
  //   description:
  //     'Developed React Native applications with shared architecture so Android and iOS workflows could move faster while preserving consistent product behavior and API-connected UI states.',
  //   techStack: ['React Native', 'JavaScript', 'API Integration', 'Git', 'Mobile UI'],
  //   thumbnail: 'from-plum via-ink to-copper',
  //   liveLink: null,
  //   githubLink: 'https://github.com/yashuthigulla',
  //   category: 'Mobile',
  //   slug: 'unified-mobile-app-builds',
  //   icon: 'mobile',
  //   metrics: [
  //     { value: '40%', label: 'Lower platform effort' },
  //     { value: '2', label: 'Cross-platform apps' },
  //     { value: '1', label: 'Shared codebase' },
  //   ],
  // },
  {
    title: 'Swachify',
    description:
      'Developed a smart waste management platform enabling real-time waste collection monitoring, workforce tracking, route optimization, and offline-first mobile operations for efficient municipal waste management.',
    techStack: ['React Native', 'Flutter', '.NET Core', 'Firebase', 'Google Maps API'],
    thumbnail: 'from-plum via-ink to-copper',
    liveLink: null,
    githubLink: 'https://github.com/yashuthigulla',
    category: 'Mobile',
    slug: 'swachify',
    icon: 'mobile',
    metrics: [
      { value: '100%', label: 'Offline field operations support' },
      { value: 'Real-time', label: 'Collection tracking' },
      { value: 'GPS', label: 'Route monitoring system' },
    ],
  },
  {
    title: 'FastAPI MySQL Backend API',
    description:
      'Designed a FastAPI backend flow around product-style data, MySQL persistence, REST API endpoints, request validation, and frontend-ready responses for recruiter-friendly backend proof.',
    techStack: ['Python', 'FastAPI', 'MySQL', 'REST APIs', 'Pydantic', 'Backend'],
    thumbnail: 'from-teal via-ink to-copper',
    liveLink: null,
    githubLink: 'https://github.com/yashuthigulla',
    category: 'Backend',
    slug: 'fastapi-mysql-backend-api',
    icon: 'database',
    metrics: [
      { value: 'REST', label: 'Route design' },
      { value: 'MySQL', label: 'Database integration' },
      { value: 'FastAPI', label: 'Python backend' },
    ],
  },
  {
    title: 'AI Voice Assistant',
    description:
      'Built a voice-enabled AI assistant that listens to user commands, processes natural language input, and responds with useful task-focused output through a conversational interface.',
    techStack: ['Python', 'Speech Recognition', 'Text-to-Speech', 'NLP', 'AI Assistant', 'Automation'],
    thumbnail: 'from-ink via-teal to-plum',
    liveLink: null,
    githubLink: 'https://github.com/yashuthigulla',
    category: 'AI / Voice',
    slug: 'ai-voice-assistant',
    icon: 'mic',
    metrics: [
      { value: 'Voice', label: 'Command input' },
      { value: 'AI', label: 'Assistant workflow' },
      { value: 'TTS', label: 'Spoken responses' },
    ],
  },
  {
    title: 'Gesture Virtual Keyboard',
    description:
      'Created a touchless virtual keyboard prototype with Python and OpenCV, processing webcam gestures in real time and mapping hand movement into keyboard interaction.',
    techStack: ['Python', 'OpenCV', 'FastAPI', 'NumPy', 'Real-time Processing'],
    thumbnail: 'from-teal via-ink to-vellum',
    liveLink: null,
    githubLink: 'https://github.com/yashuthigulla',
    category: 'AI / CV',
    slug: 'gesture-virtual-keyboard',
    icon: 'keyboard',
    metrics: [
      { value: '85%', label: 'Recognition target' },
      { value: '30 FPS', label: 'Input stream' },
      { value: '<200ms', label: 'Response goal' },
    ],
  },
];
