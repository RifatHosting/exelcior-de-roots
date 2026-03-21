import type { Service, PortfolioItem, Testimonial, FAQItem, ProcessStep, PricingPlan, SiteSettings } from '@/types';

export const defaultSettings: SiteSettings = {
  siteName: 'Rifat Future',
  logo: '/logo.svg',
  favicon: '/favicon.ico',
  email: 'hello@rifatfuture.com',
  phone: '+1 (555) 123-4567',
  address: '123 Web Street, Digital City, DC 12345',
  socialLinks: {
    facebook: 'https://facebook.com/rifatfuture',
    twitter: 'https://twitter.com/rifatfuture',
    instagram: 'https://instagram.com/rifatfuture',
    linkedin: 'https://linkedin.com/company/rifatfuture',
    github: 'https://github.com/rifatfuture',
  },
  seo: {
    title: 'Rifat Future - Professional Frontend Development Services',
    description: 'Get a stunning, responsive website that converts visitors into customers. Professional frontend development services starting from $150.',
    keywords: 'web development, frontend, react, website design, landing page, ecommerce',
  },
};

export const services: Service[] = [
  {
    id: '1',
    title: 'Landing Page',
    priceRange: '$150 - $350',
    description: 'Perfect for showcasing your product or service with a stunning single-page website.',
    features: [
      'Single page design',
      'Mobile responsive',
      '2 revision rounds',
      '3-5 days delivery',
      'SEO optimized',
    ],
    icon: 'Layout',
  },
  {
    id: '2',
    title: 'Multi-Page Website',
    priceRange: '$300 - $800',
    description: 'Complete website with multiple pages, navigation, and cohesive design.',
    features: [
      'Up to 5 pages',
      'Mobile responsive',
      '4 revision rounds',
      '7-10 days delivery',
      'Contact form integration',
      'Basic SEO setup',
    ],
    icon: 'Layers',
  },
  {
    id: '3',
    title: 'E-commerce Frontend',
    priceRange: '$500 - $1500',
    description: 'Online store with product listings, cart, and checkout interface.',
    features: [
      'Product catalog',
      'Shopping cart',
      'Checkout flow',
      'User authentication',
      'Payment integration',
      'Admin dashboard',
    ],
    icon: 'ShoppingCart',
  },
  {
    id: '4',
    title: 'Web Application',
    priceRange: '$800 - $2500',
    description: 'Complex web apps with dashboards, user accounts, and dynamic features.',
    features: [
      'User dashboard',
      'Authentication system',
      'Real-time features',
      'API integration',
      'Database design',
      'Scalable architecture',
    ],
    icon: 'AppWindow',
  },
  {
    id: '5',
    title: 'UI/UX Design',
    priceRange: '$200 - $600',
    description: 'Professional design mockups and prototypes for your web project.',
    features: [
      'Wireframing',
      'High-fidelity mockups',
      'Interactive prototypes',
      'Design system',
      'User research',
      'Usability testing',
    ],
    icon: 'Palette',
  },
  {
    id: '6',
    title: 'Website Redesign',
    priceRange: '$250 - $700',
    description: 'Transform your existing website with modern design and better performance.',
    features: [
      'Modern UI/UX',
      'Performance optimization',
      'Mobile-first approach',
      'SEO improvement',
      'Content migration',
      'Analytics setup',
    ],
    icon: 'RefreshCw',
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Modern online shopping experience with seamless checkout flow',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Stripe'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    category: 'E-commerce',
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard for startups with real-time data visualization',
    technologies: ['Next.js', 'TypeScript', 'Chart.js', 'Prisma'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    category: 'Web App',
  },
  {
    id: '3',
    title: 'Corporate Website',
    description: 'Professional company presence with modern design',
    technologies: ['Vue.js', 'Nuxt.js', 'SCSS', 'GSAP'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    category: 'Corporate',
  },
  {
    id: '4',
    title: 'Creative Portfolio',
    description: 'Stunning portfolio site for a graphic designer',
    technologies: ['React', 'Framer Motion', 'Three.js'],
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    category: 'Portfolio',
  },
  {
    id: '5',
    title: 'Restaurant Website',
    description: 'Elegant dining experience with online reservation system',
    technologies: ['React', 'Node.js', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    category: 'Hospitality',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO, TechStart',
    content: 'Amazing work! My website looks professional and loads fast. Highly recommend! The team was responsive and delivered exactly what I needed.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Founder, GrowthLabs',
    content: 'Great communication and delivered on time. The design exceeded my expectations. Will definitely work with them again on future projects.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Davis',
    role: 'Marketing Director',
    content: 'Best investment for my business. The website has already brought in new customers. The ROI has been incredible!',
    rating: 5,
  },
  {
    id: '4',
    name: 'David Wilson',
    role: 'Small Business Owner',
    content: 'Professional service from start to finish. They understood my vision and created exactly what I needed. Highly recommended!',
    rating: 5,
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    role: 'Freelance Designer',
    content: 'They understood my vision perfectly and created exactly what I needed. The attention to detail was impressive.',
    rating: 5,
  },
  {
    id: '6',
    name: 'James Brown',
    role: 'Startup Founder',
    content: 'Affordable pricing without compromising on quality. Thank you for the amazing work!',
    rating: 5,
  },
];

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'How long does it take to build a website?',
    answer: 'Timeline depends on complexity. A simple landing page takes 3-5 days, while a multi-page website typically takes 1-2 weeks. We\'ll provide a specific timeline during consultation.',
  },
  {
    id: '2',
    question: 'What technologies do you use?',
    answer: 'We use modern technologies like React, Next.js, Vue.js, Tailwind CSS, and TypeScript. The tech stack is chosen based on your project requirements.',
  },
  {
    id: '3',
    question: 'Do you provide design services?',
    answer: 'Yes! We offer UI/UX design services including wireframes, mockups, and prototypes. We can also work with your existing designs.',
  },
  {
    id: '4',
    question: 'What is your revision policy?',
    answer: 'Each package includes a set number of revision rounds. Additional revisions can be accommodated at an hourly rate.',
  },
  {
    id: '5',
    question: 'Do you offer ongoing support?',
    answer: 'Yes, we offer maintenance packages for updates, bug fixes, and minor changes after launch.',
  },
  {
    id: '6',
    question: 'How do we get started?',
    answer: 'Simply click "Get Started" or send us an email. We\'ll schedule a free consultation to discuss your project.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: '1',
    number: 1,
    title: 'Consultation',
    description: 'Discuss your requirements, goals, and vision for the project.',
    icon: 'MessageCircle',
  },
  {
    id: '2',
    number: 2,
    title: 'Design',
    description: 'We create mockups and prototypes for your approval.',
    icon: 'PenTool',
  },
  {
    id: '3',
    number: 3,
    title: 'Development',
    description: 'Building your website with clean, optimized code.',
    icon: 'Code',
  },
  {
    id: '4',
    number: 4,
    title: 'Delivery',
    description: 'Launch your website with full support and documentation.',
    icon: 'Rocket',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    price: '$150',
    description: 'Perfect for simple landing pages',
    features: [
      'Single page website',
      'Responsive design',
      '2 revision rounds',
      '3 days delivery',
      'Basic SEO',
    ],
  },
  {
    id: '2',
    name: 'Professional',
    price: '$350',
    description: 'Best for business websites',
    popular: true,
    features: [
      'Up to 5 pages',
      'Responsive design',
      '4 revision rounds',
      '7 days delivery',
      'Contact form',
      'Advanced SEO',
      'Analytics setup',
    ],
  },
  {
    id: '3',
    name: 'Enterprise',
    price: 'Custom',
    description: 'For complex projects',
    features: [
      'Unlimited pages',
      'Advanced features',
      'Unlimited revisions',
      'Priority support',
      'Custom integrations',
      'Dedicated manager',
    ],
  },
];

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];
