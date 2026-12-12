import type { Service } from '@/types';

/**
 * Navirax AI service pillars.
 * Slugs are kept stable because the contact form and Firestore rules use them.
 */
export const services: Service[] = [
  {
    slug: 'ai-agentic-ai',
    icon: 'brain',
    name: 'AI & Intelligent Automation',
    tagline: 'Make business operations intelligent.',
    short: 'Generative and agentic AI, assistants, document AI, knowledge systems and AI-powered automation.',
    description:
      'We design and build AI that does real work inside your business: agents and assistants that support teams and customers, document AI that reads and validates paperwork, knowledge systems that answer from your own data, and automation that removes repetitive steps end to end.',
    capabilities: [
      'Generative AI and agentic AI solutions',
      'AI business assistants and chatbots',
      'Intelligent document processing and OCR',
      'RAG-based enterprise knowledge systems',
      'AI-powered workflow automation',
      'AI integration with OpenAI, Gemini and AWS Bedrock',
      'Data pipelines, analytics and dashboards for AI',
      'AI application development and deployment'
    ],
    idealFor: ['Insurance & BFSI', 'Healthcare', 'Logistics', 'SMEs & enterprises'],
    outcomes: ['Less manual work', 'Faster processing', 'Decisions backed by data']
  },
  {
    slug: 'custom-software',
    icon: 'code',
    name: 'Enterprise Software & Digital Transformation',
    tagline: 'Build scalable software that transforms businesses.',
    short: 'Web and mobile applications, portals, CRM/ERP, integrations and legacy modernization.',
    description:
      'We engineer the systems your business runs on: custom web and mobile applications, portals and management systems, integrations that connect your tools, and a step-by-step path from legacy platforms and paper processes to modern, connected operations.',
    capabilities: [
      'Custom web application development',
      'Mobile application development',
      'Enterprise portals, CRM and ERP systems',
      'Workflow, ticketing and management systems',
      'API development and third-party integrations',
      'Legacy application modernization',
      'Enterprise application architecture',
      'Digital transformation consulting'
    ],
    idealFor: ['Startups & SMEs', 'Insurance companies', 'Financial institutions', 'Established businesses'],
    outcomes: ['Modern business applications', 'Digitized operations', 'Connected systems']
  },
  {
    slug: 'cloud-devops',
    icon: 'cloud',
    name: 'Cloud, DevOps & Managed Technology',
    tagline: 'Make business technology secure, scalable and reliable.',
    short: 'AWS architecture, cloud migration, CI/CD, containers, monitoring and ongoing support.',
    description:
      'We design, deploy and run the infrastructure behind your applications: secure cloud foundations, automated delivery pipelines, containerized workloads and monitoring, with ongoing maintenance so your technology keeps performing as you grow.',
    capabilities: [
      'AWS cloud architecture and deployment',
      'Cloud migration and modernization',
      'CI/CD pipeline implementation',
      'Docker and containerization',
      'Infrastructure automation',
      'Application monitoring and maintenance',
      'Database architecture and optimization',
      'Security implementation and technical assessments'
    ],
    idealFor: ['Startups', 'Growing companies', 'Enterprises'],
    outcomes: ['Reliable infrastructure', 'Less operational complexity', 'Ongoing technology support']
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** How the three pillars combine into one solution (Home + Services). */
export const integratedExample = {
  title: 'Example: automating document-heavy operations',
  steps: [
    { pillar: 'AI', text: 'AI reads incoming documents, extracts the data and flags anything unusual.' },
    { pillar: 'Software', text: 'An enterprise application routes each case through your workflow and approvals.' },
    { pillar: 'Cloud', text: 'Secure, monitored cloud infrastructure hosts it all and scales with demand.' }
  ]
};

/** Technology we work with (Services page). */
export const techStack: { group: string; items: string[] }[] = [
  { group: 'AI & Data', items: ['OpenAI', 'Google Gemini', 'AWS Bedrock', 'RAG & vector search', 'OCR'] },
  { group: 'Frontend & Mobile', items: ['React', 'Next.js', 'TypeScript', 'React Native'] },
  { group: 'Backend & APIs', items: ['Node.js', 'NestJS', 'REST APIs', 'BPMN workflow engines', 'Queues & workers'] },
  { group: 'Databases', items: ['MongoDB', 'SQL Server', 'Redis'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Docker', 'CI/CD pipelines', 'Infrastructure as code', 'Monitoring'] }
];
