// Case studies shown in the "Case Studies" section.
// Metrics come from the experience section of the resume. Edit freely.
export interface CaseStudy {
  title: string
  category: string
  link: string
  problem: string
  solution: string
  results: { value: string; label: string }[]
  stack: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Qamar Medical Center',
    category: 'Healthcare · WordPress',
    link: 'https://qamarmedicalcenter.com',
    problem:
      'Patients need to find doctors, services and contact details in seconds, mostly from their phones. A slow or cluttered site loses them before they call.',
    solution:
      'Built a mobile-first custom WordPress site with a clear service structure, optimised images and lean code so pages load fast on any connection.',
    results: [
      { value: '< 2s', label: 'page load time' },
      { value: '+40%', label: 'Core Web Vitals' },
    ],
    stack: ['WordPress', 'Mobile-first', 'PageSpeed'],
  },
  {
    title: 'Mandelli',
    category: 'International Business Site · Custom WordPress Theme',
    link: 'https://mandelli.it',
    problem:
      'An international company needed a site that looks credible to overseas buyers and ranks in search, without being slow or hard to maintain.',
    solution:
      'Developed a custom WordPress theme with technical SEO, mobile-first layouts and performance tuning measured with PageSpeed Insights and GTmetrix.',
    results: [
      { value: '+45%', label: 'site speed' },
      { value: '+25%', label: 'organic visibility' },
    ],
    stack: ['WordPress', 'Custom Theme', 'Technical SEO'],
  },
  {
    title: 'Cloud Retailer',
    category: 'E-commerce · WordPress / WooCommerce',
    link: 'https://cloudretailer.com',
    problem:
      'Online stores lose sales at checkout when pages are slow and the buying flow has too many steps.',
    solution:
      'Customised WooCommerce with a streamlined checkout, optimised product pages and caching to keep the store fast during browsing and payment.',
    results: [
      { value: '+30%', label: 'checkout efficiency' },
      { value: '+45%', label: 'site speed' },
    ],
    stack: ['WooCommerce', 'WordPress', 'GTmetrix'],
  },
  {
    title: 'Your Mellon & WoofTrolly',
    category: 'SaaS Platforms · Vue / React',
    link: 'https://yourmellon.com',
    problem:
      'Fast-moving product teams need web apps that stay quick as features grow, and a codebase that does not slow every new release down.',
    solution:
      'Built the front-ends with Vue.js, React and Pinia on a reusable component library, with optimised Axios REST API integrations for data loading.',
    results: [
      { value: '+35%', label: 'app performance' },
      { value: '-25%', label: 'development time' },
      { value: '+40%', label: 'data-fetching efficiency' },
    ],
    stack: ['Vue.js', 'React', 'Pinia', 'Axios'],
  },
]
