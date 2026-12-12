import type { IconName } from '@/components/ui/Icon';

/**
 * Navirax Flow – the flagship platform.
 * Rename the product here; every page reads from this file.
 */
export const platform = {
  name: 'Navirax Flow',
  slug: 'navirax-flow',
  tagline: 'Design, automate and run any business process.',
  summary:
    'Navirax Flow is a low-code platform for intelligent process automation. Teams design processes visually, automate decisions with rules and AI, connect existing systems, and run everything with full visibility and control, for any industry and any process.',
  status: 'In active development · Early access open',
  ownership:
    'Navirax Flow is a proprietary platform conceived, designed and engineered by Navirax AI. Interface previews on this site are illustrative.'
};

export const platformPillars: { icon: IconName; title: string; text: string }[] = [
  { icon: 'workflow', title: 'Design', text: 'Model any process visually with drag-and-drop, built on the open BPMN 2.0 standard.' },
  { icon: 'brain', title: 'Automate', text: 'Let AI read documents, extract data and take on repetitive work end to end.' },
  { icon: 'target', title: 'Decide', text: 'Encode business policy as rules and decision tables that business teams can change.' },
  { icon: 'layers', title: 'Connect', text: 'Integrate core systems, databases, APIs and messaging without custom glue code.' },
  { icon: 'chart', title: 'Operate', text: 'Track every case, deadline and exception live, and recover issues in a click.' }
];

export const platformModules: { icon: IconName; title: string; text: string; points: string[] }[] = [
  {
    icon: 'users',
    title: 'AI Agent Studio',
    text: 'Create as many AI agents as your business needs, each with its own role, tools and guardrails.',
    points: ['Unlimited agents, one per role or task', 'Agents call tools, APIs and workflows', 'Multi-agent collaboration and hand-offs', 'Human approval where it matters']
  },
  {
    icon: 'workflow',
    title: 'Visual Process Studio',
    text: 'A browser-based designer for modelling processes, forms and screens.',
    points: ['BPMN 2.0 drag-and-drop modelling', 'Configurable task palette', 'Form and screen builder', 'Versioned process assets']
  },
  {
    icon: 'cpu',
    title: 'Workflow Engine',
    text: 'Runs long-lived processes reliably, from minutes to months.',
    points: ['Human, system and AI tasks', 'Timers, events and sub-processes', 'Durable queues with automatic retry', 'Pause, resume and recover instances']
  },
  {
    icon: 'target',
    title: 'Rules & Decision Engine',
    text: 'Business logic lives outside the code, where the business can own it.',
    points: ['Rules and rule sets', 'Decision tables', 'Pass / refer / decline outcomes', 'Full decision traceability']
  },
  {
    icon: 'brain',
    title: 'Document & AI Services',
    text: 'Turns documents and unstructured inputs into structured, validated data.',
    points: ['OCR and data extraction', 'Document checklists and verification', 'LLM-powered assistants and agents', 'Human-in-the-loop review']
  },
  {
    icon: 'layers',
    title: 'Integration Hub',
    text: 'Connects the platform to the systems a business already runs on.',
    points: ['REST APIs and webhooks', 'SQL and NoSQL data sources', 'Email, SMS and PDF generation', 'Circuit breakers and replay']
  },
  {
    icon: 'chart',
    title: 'Operations Console',
    text: 'One place to see and steer everything that is in flight.',
    points: ['Role-based work queues', 'SLA and deadline tracking', 'Exception and stuck-case recovery', 'Live metrics and health']
  },
  {
    icon: 'lock',
    title: 'Security & Governance',
    text: 'Enterprise controls designed in from the first line of code.',
    points: ['Single sign-on and role-based access', 'Immutable audit trail', 'Sensitive-data masking', 'Environment promotion with rollback']
  }
];

export const platformUseCases: { icon: IconName; industry: string; examples: string }[] = [
  { icon: 'bank', industry: 'Banking & Finance', examples: 'Loan origination, KYC onboarding, account servicing' },
  { icon: 'shield', industry: 'Insurance', examples: 'Onboarding, claims, renewals, servicing requests' },
  { icon: 'heart', industry: 'Healthcare', examples: 'Patient intake, approvals, records processing' },
  { icon: 'bag', industry: 'Retail & E-commerce', examples: 'Returns, vendor onboarding, order exceptions' },
  { icon: 'truck', industry: 'Logistics', examples: 'Shipment documentation, delivery exceptions' },
  { icon: 'cap', industry: 'Education', examples: 'Admissions, scholarships, certifications' },
  { icon: 'users', industry: 'HR & Operations', examples: 'Employee onboarding, procurement, approvals' },
  { icon: 'rocket', industry: 'Startups & SaaS', examples: 'Customer onboarding, back-office automation' }
];

/** Example agents shown in the Agent Studio section (illustrative roles, not deployments). */
export const exampleAgents: { icon: IconName; name: string; task: string }[] = [
  { icon: 'mail', name: 'Intake Agent', task: 'Reads emails and forms, opens the right case' },
  { icon: 'brain', name: 'Document Agent', task: 'Extracts and validates data from any document' },
  { icon: 'target', name: 'Decision Agent', task: 'Applies policy rules and explains every outcome' },
  { icon: 'users', name: 'Service Agent', task: 'Answers customers and staff around the clock' },
  { icon: 'chart', name: 'Insight Agent', task: 'Watches operations and flags risks early' },
  { icon: 'spark', name: 'Your Agent', task: 'Any role your business needs, designed with you' }
];

export const extensibility: { icon: IconName; title: string; text: string }[] = [
  { icon: 'box', title: 'Plug-in architecture', text: 'New task types, connectors and screens plug into the platform without changing its core.' },
  { icon: 'spark', title: 'Built for you, with AI', text: 'Need a capability that does not exist yet? We design and build it, using AI-assisted engineering to deliver in days rather than months.' },
  { icon: 'code', title: 'Open APIs', text: 'Every process, rule and agent is reachable by API, so your own teams can extend the platform too.' }
];
