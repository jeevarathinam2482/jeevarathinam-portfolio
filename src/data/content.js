export const profile = {
  name: 'Jeevarathinam',
  role: 'Software Engineering Student',
  headline: 'Curious minds. Bold ideas. Software that solves real problems.',
  education: 'Integrated M.Tech Software Engineering · VIT Vellore',
  email: 'jeevarathinam2482@gmail.com',
  github: 'https://github.com/jeevarathinam2482',
  linkedin: 'https://www.linkedin.com/in/jeevarathinam-m-533590388',
  nandui: 'https://nandui.in',
  tailors: 'https://sribharathitailors.com',
  location: 'Vellore, Tamil Nadu, India',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'ventures', label: 'Ravtrix' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: [
      { name: 'Python', level: 'Basic' },
      { name: 'C++', level: 'Basic' },
      { name: 'Java', level: 'Beginner' },
    ],
  },
  {
    title: 'Web Development',
    icon: 'layout',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript', level: 'Foundational / Learning' },
      { name: 'Responsive Web Design' },
      { name: 'Website Development' },
      { name: 'UI Implementation' },
    ],
  },
  {
    title: 'Tools',
    icon: 'tool',
    items: [
      { name: 'Visual Studio Code' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'OpenCode' },
      { name: 'Supabase', level: 'Basic project experience' },
      { name: 'GoHighLevel', level: 'Website building and business workflow experience' },
    ],
  },
  {
    title: 'AI & Development',
    icon: 'spark',
    items: [
      { name: 'AI-Assisted Development' },
      { name: 'Prompt Engineering Fundamentals' },
      { name: 'AI Coding Agents' },
      { name: 'AI-Powered Prototyping' },
      { name: 'Rapid Prototyping' },
    ],
  },
  {
    title: 'Core Competencies',
    icon: 'compass',
    items: [
      { name: 'Problem Solving' },
      { name: 'Analytical Thinking' },
      { name: 'Creative Thinking' },
      { name: 'Software Project Development' },
      { name: 'Understanding Business Requirements' },
      { name: 'Product-Oriented Thinking' },
    ],
  },
]

export const services = [
  {
    title: 'Business Website Development',
    description: 'Fast, mobile-friendly websites that clearly explain what a local business does and make it easy to get in touch.',
  },
  {
    title: 'Landing Page Development',
    description: 'Focused single pages for a launch, service, offer or campaign, built around one clear next step.',
  },
  {
    title: 'Appointment Booking Websites',
    description: 'Simple booking flows that let customers request or schedule a time without back-and-forth calls.',
  },
  {
    title: 'Custom Web Applications',
    description: 'Small, purpose-built tools shaped around how a business actually works — from enquiries to records and reports.',
  },
  {
    title: 'Website Maintenance',
    description: 'Content updates, small fixes, backups and keeping an existing site healthy, current and running smoothly.',
  },
  {
    title: 'Search Engine Optimization (SEO)',
    description: 'Clean structure, local keywords, metadata and technical basics so the right customers can find the business.',
  },
  {
    title: 'Google Business Profile Setup and Management',
    description: 'Accurate hours, services, photos and directions so local customers find the right information when they search.',
  },
  {
    title: 'Online Reputation and Review Growth Strategies',
    description: 'Practical, honest ways to invite reviews and respond thoughtfully to customer feedback.',
  },
  {
    title: 'AI-Powered Website Chatbots',
    description: 'Website chat assistants that answer common questions and help capture enquiries.',
    tag: 'Emerging',
  },
  {
    title: 'Digital Presence Improvement',
    description: 'A practical review of a business’s website, listings and first impression, with a clear list of what to improve.',
  },
]

export const projects = [
  {
    id: 'resolvex',
    index: '01',
    title: 'ResolveX',
    subtitle: 'Smart Public Infrastructure Issue Reporting and Resolution Platform',
    kicker: 'Civic technology · Platform concept',
    description:
      'A platform designed to help citizens report public infrastructure problems such as damaged roads, broken streetlights and water leakage. Citizens can submit reports with images and location information, track complaints and monitor resolution progress. Municipal officers have a dedicated interface to manage and prioritize issues.',
    features: [
      'Citizen and officer interfaces',
      'Image-based reporting',
      'Location-based complaint reporting',
      'Complaint tracking',
      'Officer command center',
      'Priority-based issue management',
    ],
    tech: [],
    techNote: 'Technology stack not published yet — there is no public repository to verify it.',
    status: 'In development',
    statusTone: 'progress',
    links: {
      profile: 'https://github.com/jeevarathinam2482',
    },
    repoNote: 'Repository not publicly listed yet',
    image: {
      small: '/assets/images/project-resolvex-900.webp',
      large: '/assets/images/project-resolvex-1800.webp',
      width: 1800,
      height: 915,
      alt: 'ResolveX homepage showing a dark 3D city dashboard with coloured issue markers and navigation for Explore City, Report Issue, Track Report and Command Center.',
      note: 'ResolveX 3D city dashboard',
    },
  },
  {
    id: 'sri-bharathi-tailors',
    index: '02',
    title: 'Sri Bharathi Tailors',
    subtitle: 'Business Website for a Local Tailoring Studio',
    kicker: 'Real-world website · Local business',
    description:
      'A website developed for a real local tailoring business, demonstrating practical website development and digital presence creation. The live site presents services, a gallery, customer reviews and directions, with an enquiry form connected to a small server-side API.',
    features: [
      'Responsive six-page website',
      'Services, gallery, reviews and contact pages',
      'Enquiry form with Express API storage',
      'Google Maps directions and local business information',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js'],
    status: 'Live website',
    statusTone: 'live',
    links: {
      live: 'https://sribharathitailors.com',
      repo: 'https://github.com/jeevarathinam2482/Professional-Tailoring-Website',
    },
    image: {
      small: '/assets/images/project-sri-bharathi-tailors-900.webp',
      large: '/assets/images/project-sri-bharathi-tailors-1800.webp',
      width: 1800,
      height: 927,
      alt: 'Sri Bharathi Tailors homepage with a deep maroon and cream layout, headline “Best Tailor in Vellore for Bridal Blouse Stitching & Aari Embroidery”, a boutique photograph and a rating card.',
      note: 'Sri Bharathi Tailors homepage',
    },
  },
  {
    id: 'disk-arm-optimizer',
    index: '03',
    title: 'Disk Arm Optimizer',
    subtitle: 'Comparative Benchmark Analysis of Disk Scheduling Algorithms',
    kicker: 'Operating systems · Educational simulator',
    description:
      'An academic software project focused on disk scheduling algorithms and comparative performance analysis of disk arm movement. It models seek movement on a simplified cylinder range and compares six scheduling algorithms using the same queue, head position, range and initial direction.',
    features: [
      'FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK',
      'Same-input comparison across algorithms',
      'Service sequence, movement trace and charts',
      'Explicitly an educational model, not live hardware benchmarking',
    ],
    tech: ['JavaScript', 'Vite', 'HTML5', 'CSS3'],
    status: 'Academic project',
    statusTone: 'academic',
    links: {
      repo: 'https://github.com/jeevarathinam2482/disk-arm-optimizer',
    },
    image: {
      small: '/assets/images/project-disk-arm-optimizer-900.webp',
      large: '/assets/images/project-disk-arm-optimizer-1800.webp',
      width: 1800,
      height: 940,
      alt: 'Disk Arm Optimizer simulator page with queue and disk settings on the left and simulation results on the right, showing total movement 236, average 29.5, an SSTF service sequence and movement trace.',
      note: 'Disk Arm Optimizer simulator',
    },
  },
  {
    id: 'first-farmer',
    index: '04',
    title: 'First-Farmer Agricultural Seed System',
    subtitle: 'Full-Stack Agricultural Learning Platform',
    kicker: 'Agri-tech · Full-stack academic project',
    description:
      'An agricultural software project built as a complete, multilingual learning platform. It organises crop and seed knowledge from selection to post-harvest value addition, with rule-based crop recommendations, cultivation and pest guides, weather advisories, progress tracking and an admin panel.',
    features: [
      'Crop library and rule-based recommendations',
      'Cultivation, pest, harvest and post-harvest guides',
      'English, Tamil and Hindi interface',
      'Student progress, bookmarks, chatbot and admin panel',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'SQLite / MySQL'],
    status: 'Academic project',
    statusTone: 'academic',
    links: {
      repo: 'https://github.com/jeevarathinam2482/First-Farmer-Agricultural-Seed-System',
    },
    image: {
      small: '/assets/images/project-first-farmer-900.webp',
      large: '/assets/images/project-first-farmer-1800.webp',
      width: 1800,
      height: 880,
      alt: 'First Farmer learning hub homepage with a deep green interface, the headline “Cultivate clarity. From soil to shelf.”, a field intelligence panel and crop cards.',
      note: 'First Farmer learning hub',
    },
  },
  {
    id: 'nandui',
    index: '05',
    title: 'NANDUI.in',
    subtitle: 'Partner Program Association · Digital Services Platform',
    kicker: 'Partner Program · Website development and digital services',
    description:
      'Associated with NANDUI.in through its Partner Program, gaining exposure to website development, digital services and professional collaboration. NANDUI.in is an external platform — it is charted here as a Partner Program association, not as an owned codebase.',
    features: [
      'Partner Program association with NANDUI.in',
      'Exposure to website development and digital services',
      'Professional collaboration',
      'Live platform at nandui.in',
    ],
    tech: [],
    techNote:
      'Platform technology not claimed — NANDUI.in is an external platform, and there is no public code repository to verify a stack from.',
    status: 'Partner Program',
    statusTone: 'partner',
    links: {
      live: 'https://nandui.in',
    },
    repoNote: 'External platform · no code repository linked',
    image: {
      small: '/assets/images/nandui-showcase-900.webp',
      large: '/assets/images/nandui-showcase-1800.webp',
      width: 1800,
      height: 889,
      alt: 'Screenshot of the NANDUI.in homepage with a red, black and cream design, a racing car illustration and the headline “More than websites. We build what\'s next.”',
      note: 'NANDUI.in homepage',
    },
  },
]

export const roadmap = [
  {
    title: 'Learning and growing at VIT',
    note: 'Building a foundation in software engineering.',
    tag: 'Now',
  },
  {
    title: 'Improving software engineering skills',
    note: 'Practising programming, web development and clean thinking.',
    tag: 'Ongoing',
  },
  {
    title: 'Building practical software projects',
    note: 'Turning ideas into working tools, platforms and websites.',
    tag: 'Ongoing',
  },
  {
    title: 'Developing entrepreneurial capabilities',
    note: 'Growing Ravtrix and learning how local businesses actually work.',
    tag: 'In progress',
  },
  {
    title: 'Building innovative technology products',
    note: 'The long-term ambition: products that solve real problems.',
    tag: 'Long-term ambition',
  },
]
