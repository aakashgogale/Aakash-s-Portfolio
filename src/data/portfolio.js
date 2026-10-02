// Single source of truth for portfolio content.
// Edit text, links and images here — components only handle presentation.

export const profile = {
  name: 'Aakash Gogale',
  shortName: 'Aakash',
  role: 'Full-stack Developer',
  location: 'Indore, India',
  timeZone: 'Asia/Kolkata',
  email: 'aakashgogale123@gmail.com',
  available: true, // shows the green "open to new projects" indicators
  github: 'https://github.com/aakashgogale',
  socials: [
    { name: 'GitHub', url: 'https://github.com/aakashgogale' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aakash-gogale-14a480377/' },
    { name: 'Instagram', url: 'https://www.instagram.com/aakashh.gogale/' },
  ],
};

export const navLinks = [
  { name: 'About', target: '#about' },
  { name: 'Services', target: '#services' },
  { name: 'Work', target: '#work' },
  { name: 'Experience', target: '#experience' },
  { name: 'Contact', target: '#contact' },
];

export const stack = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
  'Redis', 'Socket.IO', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Python', 'Flask', 'Docker',
];

export const services = [
  {
    title: 'Frontend Development',
    description: 'Fast, accessible interfaces with motion that feels intentional — from landing pages to complex app UIs.',
    tags: ['React.js', 'Tailwind CSS', 'Micro-Animations'],
  },
  {
    title: 'Backend Engineering',
    description: 'Secure, well-structured APIs with auth, queues, real-time events and payments built in.',
    tags: ['REST APIs', 'Database Design', 'Server Logic'],
  },
  {
    title: 'Mobile App Development',
    description: 'Mobile-first products that behave like native apps — on every screen size.',
    tags: ['React Native', 'iOS & Android', 'Cross-Platform'],
  },
  {
    title: 'Custom Dashboards',
    description: 'Admin consoles and internal tools that turn messy data into clear decisions.',
    tags: ['CRM Portals', 'Admin Panels', 'Data Analytics'],
  },
];

// Featured case studies — shown as the stacked cards in the Work section.
// `theme` drives the card's visual panel; `images` paths live in /public/img/projects.
export const featuredProjects = [
  {
    slug: 'eatiefy',
    name: 'Eatiefy',
    tagline: 'Food delivery, end to end.',
    type: 'Food-tech platform',
    role: 'Full-stack Developer',
    year: '2026',
    summary:
      'A food-delivery platform with customer ordering, a delivery-partner app and an admin console — tied together with real-time order tracking.',
    overview:
      'Eatiefy covers the whole order lifecycle: customers browse and order, delivery partners receive and fulfil jobs, and admins manage the platform. The backend is built to stay responsive under load, with background queues for heavy work and a socket layer for live updates.',
    highlights: [
      'Real-time order and rider tracking over Socket.IO (Redis adapter), rendered on Google Maps and Leaflet.',
      'Background job processing with BullMQ producers and workers on Redis.',
      'Razorpay payments, OTP login with refresh tokens and role-based access control.',
      'Hardened API surface: Helmet, rate limiting, Zod validation and Mongo sanitisation.',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'Razorpay'],
    live: 'https://eatiefy.com/',
    code: 'https://github.com/aakashgogale/Eatiefy',
    theme: { bg: '#1a0b0c', accent: '#E23744', glow: 'rgba(226, 55, 68, 0.45)' },
    images: {
      desktop: '/img/projects/eatiefy-landing.webp',
      mobile: '/img/projects/eatiefy-mobile.webp',
      gallery: ['/img/projects/eatiefy-desktop.webp', '/img/projects/eatiefy-features.webp'],
    },
  },
  {
    slug: 'schemaguard',
    name: 'SchemaGuard',
    tagline: 'Know before you ship.',
    type: 'Developer tool · SaaS',
    role: 'Full-stack Developer',
    year: '2026',
    summary:
      'An API schema registry that detects breaking changes before they reach consumers — upload a new version, get an instant breaking-vs-safe diff.',
    overview:
      'Teams register their REST APIs and upload schema versions as JSON. SchemaGuard classifies every change as breaking or backward-compatible, so a renamed field or a changed type gets caught in review instead of in production.',
    highlights: [
      'Diff engine written as a pure module — zero Flask or ORM dependencies, so it is trivially testable and CI-ready.',
      'Pydantic v2 validation on every input before anything touches the service layer.',
      'Version lifecycle enforced as a state machine: PENDING → ACTIVE → DEPRECATED.',
      'JWT auth via Axios interceptors, request-ID logging middleware, PostgreSQL and Docker Compose.',
    ],
    stack: ['React', 'Vite', 'Python', 'Flask', 'Pydantic', 'PostgreSQL', 'Docker'],
    live: 'https://schema-guard-product.vercel.app',
    code: 'https://github.com/aakashgogale/SchemaGuard-Product',
    theme: { bg: '#0d1226', accent: '#6366F1', glow: 'rgba(99, 102, 241, 0.5)' },
    images: {
      desktop: '/img/projects/schemaguard-desktop.webp',
      mobile: '/img/projects/schemaguard-mobile.webp',
      gallery: ['/img/projects/schemaguard-problem.webp'],
    },
  },
  {
    slug: 'sikh-street',
    name: 'Sikh Street',
    tagline: 'Heritage, made shoppable.',
    type: 'Mobile-first commerce',
    role: 'Frontend Developer',
    year: '2026',
    summary:
      'A mobile-first marketplace for Sikh books, art and heritage goods — with the feel of a native shopping app.',
    overview:
      'Sikh Street is designed for the phone first: an app-style shell with bottom navigation, search, curated collections, wishlist and cart — written in TypeScript with typed forms and cached server state.',
    highlights: [
      'App-like mobile UX — bottom tab bar, product search, wishlist and cart flows.',
      'Server state cached with TanStack Query; lightweight global state in Zustand.',
      'Type-safe forms with React Hook Form and Zod schemas.',
      'Built in TypeScript with Tailwind CSS and Framer Motion transitions.',
    ],
    stack: ['TypeScript', 'React', 'TanStack Query', 'Zustand', 'Zod', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://sikh-street.vercel.app',
    code: 'https://github.com/aakashgogale/SikhStreet',
    theme: { bg: '#1c1006', accent: '#E0701A', glow: 'rgba(224, 112, 26, 0.45)' },
    images: {
      mobile: '/img/projects/sikhstreet-mobile.webp',
      mobileAlt: '/img/projects/sikhstreet-products.webp',
      gallery: [],
    },
  },
  {
    slug: 'shop-co',
    name: 'SHOP.CO',
    tagline: 'Commerce with a premium finish.',
    type: 'MERN e-commerce',
    role: 'Full-stack Developer',
    year: '2026',
    summary:
      'A full MERN fashion store — filterable catalogue, product detail pages, cart maths and JWT auth, wrapped in a polished, animated UI.',
    overview:
      'SHOP.CO brings a premium storefront design to life and backs it with a real API. Shoppers can filter, sort and search the catalogue, pick sizes and colours, and manage a cart with live totals.',
    highlights: [
      'Catalogue with category, price-range and rating filters, sorting and search.',
      'Product pages with image gallery, size/colour selectors and quantity controls.',
      'Cart with live subtotal, discount and delivery calculations.',
      'Express + MongoDB API with JWT authentication and bcrypt-hashed credentials.',
    ],
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://e-shope-ebon.vercel.app',
    code: 'https://github.com/aakashgogale/E-Shope',
    theme: { bg: '#141414', accent: '#F2EFE8', glow: 'rgba(242, 239, 232, 0.28)' },
    images: {
      desktop: '/img/projects/shopco-desktop.webp',
      mobile: '/img/projects/shopco-mobile.webp',
      gallery: [],
    },
  },
];

// Compact list under the featured stack.
export const moreProjects = [
  {
    name: 'K9 Rides',
    description: 'Super-app combining ride-hailing and food delivery, with a Three.js landing experience.',
    stack: ['React', 'Three.js', 'Socket.IO', 'Node.js', 'Redis'],
    year: '2026',
    code: 'https://github.com/aakashgogale/k9rides',
    color: '#2b2b2b',
  },
  {
    name: 'Intervue Poll',
    description: 'Real-time polling for live sessions — teachers create polls, students vote, results stream in.',
    stack: ['React', 'Redux Toolkit', 'Socket.IO', 'Express'],
    year: '2026',
    live: 'https://intervue-poll-lemon.vercel.app',
    code: 'https://github.com/aakashgogale/intervue-poll',
    image: '/img/projects/intervue-desktop.webp',
    color: '#7765DA',
  },
  {
    name: 'Food View',
    description: 'Reels-style food video feed with partner uploads, saved videos and JWT auth.',
    stack: ['React', 'Express', 'MongoDB', 'ImageKit'],
    year: '2026',
    code: 'https://github.com/aakashgogale/Food-View-Fullstack-Project',
    color: '#1f3b2c',
  },
  {
    name: 'Finance Access Control API',
    description: 'Finance data backend with JWT auth and role-based access control.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    year: '2026',
    code: 'https://github.com/aakashgogale/Finance-Data-Processing-and-Access-Control-Backend',
    color: '#1d2a3a',
  },
];

export const experience = [
  {
    period: 'Now',
    role: 'Full-stack Software Developer',
    org: 'Appzeto',
    description:
      'Building TailCircle and WBI — crafting scalable, high-performance web applications with clean, user-centric experiences.',
    tags: ['MERN', 'Product engineering'],
  },
  {
    period: '2025 — Now',
    role: 'Independent product work',
    org: 'Self-directed',
    description:
      'Designed and shipped full-stack products end to end — Eatiefy, SchemaGuard, Sikh Street and SHOP.CO — from data model to deployment.',
    tags: ['Full-stack', 'Real-time', 'Payments'],
  },
  {
    period: 'Class of 2026',
    role: 'B.Tech, Computer Science & Engineering',
    org: 'Education',
    description: 'Computer-science foundations — data structures, systems and software engineering.',
    tags: ['CSE'],
  },
];

export const stats = [
  { value: 6, suffix: '+', label: 'Live products shipped' },
  { value: 20, suffix: '+', label: 'Public repositories' },
  { value: 2020, suffix: '', label: 'Creating since', plain: true },
];
