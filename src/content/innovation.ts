import type { InnovationArea } from '@/types';

export const innovationAreas: InnovationArea[] = [
  {
    icon: 'brain',
    title: 'Applied AI & Agents',
    text: 'Exploring how large language models and autonomous agents can take on real, multi-step business work safely.',
    points: ['Retrieval-augmented generation', 'Tool-using agents', 'Evaluation and guardrails']
  },
  {
    icon: 'workflow',
    title: 'Intelligent Automation',
    text: 'Combining document understanding, rules and AI to automate processes end to end, with humans in the loop.',
    points: ['Document understanding', 'Human-in-the-loop review', 'Process orchestration']
  },
  {
    icon: 'box',
    title: 'SaaS Products',
    text: 'Turning repeatable solutions into products. Our first, Navirax Flow, is a low-code platform for process automation and AI agents.',
    points: ['Multi-tenant architecture', 'Usage-based design', 'Secure by default']
  },
  {
    icon: 'spark',
    title: 'Emerging Technology',
    text: 'Tracking and prototyping with new models, platforms and techniques before they reach the mainstream.',
    points: ['Multimodal AI', 'Edge and on-device AI', 'Efficient model deployment']
  }
];

export const principles = [
  { icon: 'lock', title: 'Responsible by design', text: 'Privacy, security and transparency are considered from the first design discussion.' },
  { icon: 'check', title: 'Measured outcomes', text: 'Every initiative starts with a clear business metric it should move.' },
  { icon: 'layers', title: 'Built to evolve', text: 'Modular architecture that adapts as models, tools and needs change.' }
] as const;

export const processSteps = [
  { title: 'Consulting', text: 'Understand your goals, processes, data and constraints, and agree a clear plan.' },
  { title: 'Development', text: 'Design and engineer the solution in short iterations, with regular working demos.' },
  { title: 'Deployment', text: 'Release securely to the cloud with automated pipelines and monitoring.' },
  { title: 'Support', text: 'Maintain, improve and scale the solution for as long as you need us.' }
];
