// EDIT PRICES (in USD) / TIMELINES HERE. Other currencies are converted in utils/currency.ts. Everything on the Services section reads from this file.
export interface Service {
  title: string
  tagline: string
  priceUsd: number
  timeline: string
  features: string[]
  popular?: boolean
}

export const services: Service[] = [
  {
    title: 'Landing Page',
    tagline: 'One high-converting page to launch a product, offer or campaign.',
    priceUsd: 150,
    timeline: '2–3 days',
    features: ['Custom responsive design', 'Contact / lead form', 'Speed & SEO basics', '1 round of revisions'],
  },
  {
    title: 'Business Website',
    tagline: 'A professional 5–7 page site that builds trust and brings enquiries.',
    priceUsd: 300,
    timeline: '5–7 days',
    features: ['WordPress or Nuxt/Next build', 'Mobile-first & fast (sub-2s)', 'On-page SEO + analytics', 'Easy-to-edit content', '2 rounds of revisions'],
    popular: true,
  },
  {
    title: 'E-commerce Store',
    tagline: 'WooCommerce or Shopify store that is quick to browse and easy to buy from.',
    priceUsd: 600,
    timeline: '10–14 days',
    features: ['Product catalogue & checkout', 'Payment gateway setup', 'Speed-optimised pages', 'Basic SEO & tracking', '2 rounds of revisions'],
  },
  {
    title: 'Custom Web App',
    tagline: 'React / Vue / Next.js dashboards, SaaS front-ends and AI-powered tools.',
    priceUsd: 1200,
    timeline: '3–6 weeks',
    features: ['Reusable component architecture', 'REST API integration', 'Auth, dashboards, AI features', 'Milestone-based delivery', 'Post-launch support'],
  },
]

export const servicesNote = 'Starting prices. Final quote depends on scope — send me your idea and I\'ll reply with a clear estimate.'
