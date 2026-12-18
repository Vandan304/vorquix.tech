import sampleCommerceImg from '../assets/work/sample-commerce.jpg';
import sampleSaasImg from '../assets/work/sample-saas.jpg';
import sampleBrandImg from '../assets/work/sample-brand.jpg';
import sampleFintechImg from '../assets/work/sample-fintech.jpg';
import jobPortalImg from '../assets/work/job-portal.jpg';
import netflixCloneImg from '../assets/work/netflix-clone.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    id: 'creative',
    title: 'Creative Approach',
    description:
      'Purpose-led visual systems and original digital storytelling tailored to make brands unmistakable.',
  },
  {
    id: 'technology',
    title: 'Technology Driven',
    description:
      'Modern web architectures, clean engineering, and scalable software built for speed and longevity.',
  },
  {
    id: 'growth',
    title: 'Growth Focused',
    description:
      'Every interface, campaign, and search strategy is aligned around measurable business momentum.',
  },
];

export const SERVICES = [
  {
    number: '01',
    id: 'web-development',
    title: 'Web Development',
    iconName: 'Globe',
    shortDescription:
      'Business websites, e-commerce websites, landing pages and responsive web applications.',
    deliverables: [
      'Custom corporate & flagship websites',
      'High-converting e-commerce storefronts',
      'Campaign landing pages & interactive microsites',
      'Responsive, accessible frontend engineering',
    ],
    accentGradient: 'from-[#0060FF]/14 via-[#0099FF]/8 to-transparent',
  },
  {
    number: '02',
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    iconName: 'Share2',
    shortDescription:
      'Social media management, content strategy and digital campaigns.',
    deliverables: [
      'Multi-platform editorial & content calendars',
      'Creative visual direction & campaign assets',
      'Audience engagement & community positioning',
      'Paid social campaign structure & optimization',
    ],
    accentGradient: 'from-[#0099FF]/14 via-[#0060FF]/8 to-transparent',
  },
  {
    number: '03',
    id: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    iconName: 'TrendingUp',
    shortDescription:
      'Search engine optimization, online visibility and digital marketing strategies.',
    deliverables: [
      'Technical SEO audits & semantic site architecture',
      'On-page optimization & search intent mapping',
      'Full-funnel acquisition & conversion strategy',
      'Analytics setup & transparent reporting frameworks',
    ],
    accentGradient: 'from-[#0046C7]/14 via-[#0060FF]/8 to-transparent',
  },
  {
    number: '04',
    id: 'software-development',
    title: 'Software Development',
    iconName: 'Code2',
    shortDescription:
      'Custom software, web applications and business automation.',
    deliverables: [
      'Tailored SaaS & internal operations portals',
      'Workflow automation & system integrations',
      'API architecture & scalable cloud foundations',
      'Performance engineering & automated testing',
    ],
    accentGradient: 'from-[#0060FF]/14 via-[#00A8FF]/10 to-transparent',
  },
  {
    number: '05',
    id: 'ui-ux-branding',
    title: 'UI/UX & Branding',
    iconName: 'Layers',
    shortDescription:
      'User interface design, user experience and creative brand identity.',
    deliverables: [
      'Brand identity systems, marks & visual guidelines',
      'User research, wireframing & interactive prototyping',
      'Modular design systems & component libraries',
      'Refined product interfaces for web and mobile',
    ],
    accentGradient: 'from-[#02123B]/10 via-[#0060FF]/10 to-transparent',
  },
];

export const SAMPLE_PROJECTS = [
  {
    id: 'ai-expense-tracker',
    badge: 'MEAN Stack',
    category: 'AI & FinTech Application',
    title: 'AI Expense Tracker',
    description:
      'Intelligent personal and business expense tracking platform built on the MEAN stack with automated categorization and spending insights.',
    image: sampleFintechImg,
    imageAlt: 'AI Expense Tracker MEAN stack application preview',
    scope: ['MongoDB', 'Express.js', 'Angular', 'Node.js'],
    overview:
      'Built with MongoDB, Express, Angular, and Node.js, this AI-powered expense tracker automatically categorizes transactions, forecasts monthly budgets, and surfaces actionable financial insights.',
  },
  {
    id: 'ai-interview-platform',
    badge: 'MEAN Stack',
    category: 'AI & Recruitment Tech',
    title: 'AI Interview Platform',
    description:
      'Automated technical and behavioral interview simulator built on the MEAN stack with real-time AI evaluation and feedback.',
    image: sampleSaasImg,
    imageAlt: 'AI Interview Platform MEAN stack application preview',
    scope: ['MongoDB', 'Express.js', 'Angular', 'Node.js'],
    overview:
      'Engineered on the MEAN stack, this platform conducts adaptive AI-driven interviews, evaluates candidate responses, and generates structured readiness reports.',
  },
  {
    id: 'job-portal-mern',
    badge: 'MERN Stack',
    category: 'Full-Stack Web Platform',
    title: 'Job Portal',
    description:
      'Career discovery platform where people can easily find their ideal job, filter openings by role or location, and apply seamlessly.',
    image: jobPortalImg,
    imageAlt: 'Job Portal MERN stack application preview',
    scope: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    overview:
      'Developed with MongoDB, Express, React, and Node.js, helping job seekers find their next role effortlessly with smart search, resume uploads, and real-time application tracking.',
  },
  {
    id: 'internship-management-portal',
    badge: 'MERN Stack',
    category: 'Education & Operations',
    title: 'Internship Management Portal',
    description:
      'Centralized MERN stack portal for managing internship cohorts, mentor assignments, task submissions, and performance reviews.',
    image: sampleBrandImg,
    imageAlt: 'Internship Management Portal MERN stack application preview',
    scope: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    overview:
      'A full-stack MERN application streamlining the entire internship lifecycle—from onboarding and weekly progress tracking to mentor feedback and completion certificates.',
  },
  {
    id: 'netflix-clone-python',
    badge: 'In Progress',
    category: 'Python & Streaming UI',
    title: 'Netflix Clone',
    description:
      'Faithful Netflix-style streaming website powered by Python where users experience the exact look, browse rows, and watch previews just like Netflix.',
    image: netflixCloneImg,
    imageAlt: 'Netflix Clone Python application preview',
    scope: ['Python', 'Streaming UI', 'Still Working'],
    overview:
      'Currently in active development using Python, delivering a true-to-life Netflix browsing experience with hero trailers, categorized rows, user profiles, and watchlists.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the business and requirements.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Plan the right digital solution.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create the visual experience.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Build and test the solution.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Deploy and provide ongoing support.',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'creative-solutions',
    iconName: 'Sparkles',
    title: 'Creative Solutions',
    description:
      'Original design thinking and tailored brand experiences crafted to set your business apart in crowded digital markets.',
  },
  {
    id: 'modern-technology',
    iconName: 'Cpu',
    title: 'Modern Technology',
    description:
      'Clean, maintainable codebases and contemporary frameworks engineered for speed, security, and effortless scalability.',
  },
  {
    id: 'client-focused',
    iconName: 'Compass',
    title: 'Client-Focused Approach',
    description:
      'Transparent collaboration, structured milestones, and strategic decisions anchored directly to your business objectives.',
  },
  {
    id: 'reliable-support',
    iconName: 'ShieldCheck',
    title: 'Reliable Support',
    description:
      'Dependable post-launch guidance, iterative refinements, and long-term partnership as your digital presence evolves.',
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_SERVICES = [
  { label: 'Web Development', href: '#services' },
  { label: 'Digital Marketing', href: '#services' },
  { label: 'SEO', href: '#services' },
  { label: 'Software Development', href: '#services' },
  { label: 'Social Media Marketing', href: '#services' },
];
