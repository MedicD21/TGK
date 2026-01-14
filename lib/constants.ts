// Brand Colors
export const COLORS = {
  charcoal: '#2A2A2A',
  white: '#FFFFFF',
  sage: '#7E8F6A',
  mutedBlue: '#5B8FA3',
  warmOrange: '#E89044',
} as const

// Impact Metrics (initial values - would be fetched from backend/CMS in production)
export const INITIAL_METRICS = {
  donations: 127500,
  meals: 8420,
  families: 1240,
  chefs: 32,
}

// Navigation Links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/chef-partners', label: 'Chef Partners' },
  { href: '/impact', label: 'Impact' },
  { href: '/contact', label: 'Contact' },
]

// CTA Links
export const CTA_LINKS = {
  donate: '/donate',
  chefPartner: '/chef-partners',
  contact: '/contact',
}

// Mission Statement
export const MISSION = {
  tagline: 'Good meals. Good hearts. Good community.',
  headline: 'Feeding Community, Building Dignity',
  description: 'We partner with local chefs to provide high-quality, restaurant-grade meals to families in need. Because everyone deserves good food.',
}

// Chatbot Responses
export const CHATBOT_FAQS = [
  {
    question: 'What does The Good Kitchen Project do?',
    answer: 'We partner with local chefs and restaurants to prepare high-quality meals for families experiencing food insecurity. Our chef-powered model ensures dignity and nourishment through restaurant-grade food.',
  },
  {
    question: 'How can I donate?',
    answer: 'You can make a one-time or recurring donation on our Donate page. We accept all major payment methods through Stripe. Every contribution directly supports meal preparation and distribution.',
  },
  {
    question: 'How can chefs get involved?',
    answer: 'We offer Chef Residencies and Guest Chef Service opportunities. Visit our Chef Partners page to learn more about the partnership model and submit an application.',
  },
  {
    question: 'Are you a 501(c)(3)?',
    answer: 'Yes, The Good Kitchen Project is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible.',
  },
  {
    question: 'Where do you operate?',
    answer: 'We currently serve communities through our network of chef partners. Contact us to learn more about our service areas or to bring The Good Kitchen Project to your community.',
  },
]
