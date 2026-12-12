/**
 * Central business configuration.
 * Replace every value wrapped in [square brackets] before or after launch.
 * Empty strings hide links (e.g. social profiles) until real URLs are added.
 */
export const siteConfig = {
  name: 'Navirax AI',
  domain: 'naviraxai.com',
  /** Primary URL. Vercel redirects naviraxai.com → www.naviraxai.com (Settings → Domains). */
  url: 'https://www.naviraxai.com',
  tagline: 'Innovating Intelligence. Engineering the Future.',
  title: 'Navirax AI | Artificial Intelligence & Technology Solutions',
  description:
    'Navirax AI is building intelligent technology solutions through artificial intelligence, software engineering, business automation and digital transformation.',
  keywords: [
    'Navirax AI',
    'artificial intelligence company',
    'agentic AI',
    'AI agents',
    'LLM integration',
    'custom software development',
    'business process automation',
    'intelligent document processing',
    'cloud and DevOps',
    'data analytics',
    'digital transformation'
  ],

  contact: {
    /** Set to a real address, e.g. 'hello@naviraxai.com', once the mailbox exists. */
    email: 'rajabhishek547@gmail.com' as string,
    emailPlaceholder: '[Business email – to be added]',
    /** Display format; tel: links strip spaces automatically. */
    phone: '+91 76761 18652' as string,
    phonePlaceholder: '[Business phone – to be added]',
    address: 'Cloud 9 Apartment, Vaishali Sector 1, Ghaziabad, Uttar Pradesh 201010, India' as string,
    addressPlaceholder: '[Registered business address – to be added]',
    responseTime: 'We aim to respond to business inquiries within two business days.'
  },

  founder: {
    name: 'Abhishek Raj',
    role: 'Founder, Director & CTO',
    bio: 'Abhishek Raj is the founder of Navirax AI and serves as its Director and Chief Technology Officer. He works directly with every client, from understanding the problem to designing, building and supporting the solution.',
    photo: '/img/founder-abhishek-raj.jpg',
    linkedin: 'https://www.linkedin.com/in/abhishek-raj-7787aa134/'
  },

  legal: {
    entity: '[Legal entity name – to be added]',
    registration: '[Company registration number – to be added]',
    jurisdiction: 'India',
    privacyEmail: 'rajabhishek547@gmail.com',
    privacyLastUpdated: 'December 2026'
  },

  social: {
    /** Founder profile until a Navirax AI company page exists. */
    linkedin: 'https://www.linkedin.com/in/abhishek-raj-7787aa134/' as string,
    x: '' as string,
    github: '' as string,
    youtube: '' as string
  }
} as const;

export type SiteConfig = typeof siteConfig;
