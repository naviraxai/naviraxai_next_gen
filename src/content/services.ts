import type { Service } from '@/types';

export const services: Service[] = [
  {
    slug: 'ai-agentic-ai',
    icon: 'brain',
    name: 'Artificial Intelligence & Agentic AI',
    short: 'AI-powered solutions, intelligent agents and enterprise LLM integration.',
    description:
      'We intend to help organizations apply modern AI where it creates measurable value: assistants that support teams, agents that complete multi-step tasks, and generative applications connected securely to business data.',
    capabilities: [
      'AI-powered business solutions',
      'AI agents and intelligent assistants',
      'LLM integration and enterprise AI',
      'Generative AI applications'
    ],
    outcomes: ['Faster knowledge work', 'Always-available assistance', 'Secure use of company data']
  },
  {
    slug: 'custom-software',
    icon: 'code',
    name: 'Custom Software Development',
    short: 'Web, mobile and enterprise software, APIs and integrations.',
    description:
      'Our planned engineering practice covers the full product lifecycle: discovery, architecture, build and long-term maintenance of software that fits how your business actually operates.',
    capabilities: [
      'Web application development',
      'Mobile application development',
      'Enterprise software',
      'API development and integrations'
    ],
    outcomes: ['Software shaped to your process', 'Connected systems', 'Maintainable codebases']
  },
  {
    slug: 'process-automation',
    icon: 'workflow',
    name: 'Business Process Automation',
    short: 'Document processing, OCR, workflow and quality control automation.',
    description:
      'We plan to automate repetitive, document-heavy and rule-driven work, so teams spend less time on manual handling and more time on decisions that need human judgment.',
    capabilities: [
      'Intelligent document processing',
      'OCR and data extraction',
      'Workflow automation',
      'Quality control automation'
    ],
    outcomes: ['Less manual data entry', 'Fewer processing errors', 'Shorter turnaround times']
  },
  {
    slug: 'cloud-devops',
    icon: 'cloud',
    name: 'Cloud & DevOps',
    short: 'Cloud architecture, AWS solutions, CI/CD and scalable deployment.',
    description:
      'We aim to design reliable, secure and cost-aware cloud foundations, with automated delivery pipelines that let software ship safely and scale predictably.',
    capabilities: [
      'Cloud infrastructure and architecture',
      'AWS solutions',
      'CI/CD automation',
      'Application deployment and scalability'
    ],
    outcomes: ['Repeatable releases', 'Scalable infrastructure', 'Visibility into cloud cost']
  },
  {
    slug: 'data-analytics',
    icon: 'chart',
    name: 'Data & Analytics',
    short: 'Data engineering, BI, dashboards and decision support.',
    description:
      'We intend to turn scattered operational data into trustworthy pipelines, clear dashboards and insight that supports better, faster decisions.',
    capabilities: [
      'Data engineering',
      'Business intelligence',
      'Analytics dashboards',
      'Data-driven decision support'
    ],
    outcomes: ['One trusted source of data', 'Self-serve reporting', 'Decisions backed by evidence']
  },
  {
    slug: 'digital-transformation',
    icon: 'layers',
    name: 'Digital Transformation',
    short: 'Legacy modernization, enterprise applications and technology consulting.',
    description:
      'We plan to guide organizations from ageing systems and paper-based processes to modern, connected platforms, with a pragmatic step-by-step roadmap rather than a disruptive rewrite.',
    capabilities: [
      'Legacy system modernization',
      'Enterprise application development',
      'Technology consulting',
      'Business process digitization'
    ],
    outcomes: ['Lower technical debt', 'Digitized operations', 'A clear technology roadmap']
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
