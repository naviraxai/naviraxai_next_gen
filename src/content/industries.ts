import type { Industry } from '@/types';

export const industries: Industry[] = [
  {
    slug: 'insurance',
    icon: 'shield',
    name: 'Insurance',
    summary: 'Claims intake, policy document processing, underwriting support and customer service assistants.',
    opportunities: ['Claims and document automation', 'Policy data extraction', 'AI service assistants']
  },
  {
    slug: 'banking-finance',
    icon: 'bank',
    name: 'Banking & Finance',
    summary: 'Secure workflow automation, reporting, reconciliation support and AI-assisted analysis.',
    opportunities: ['KYC and onboarding workflows', 'Reporting and analytics', 'Back-office digitization']
  },
  {
    slug: 'healthcare',
    icon: 'heart',
    name: 'Healthcare',
    summary: 'Administrative automation, records digitization and data platforms designed with privacy in mind.',
    opportunities: ['Records and form processing', 'Scheduling and operations tools', 'Operational dashboards']
  },
  {
    slug: 'retail',
    icon: 'bag',
    name: 'Retail',
    summary: 'Demand insight, catalogue and content automation, and customer-facing assistants.',
    opportunities: ['Catalogue enrichment', 'Sales and inventory analytics', 'Shopping assistants']
  },
  {
    slug: 'education',
    icon: 'cap',
    name: 'Education',
    summary: 'Learning platforms, administration automation and AI-supported content and tutoring tools.',
    opportunities: ['Learning platforms', 'Administrative automation', 'Assistive AI tools']
  },
  {
    slug: 'logistics',
    icon: 'truck',
    name: 'Logistics',
    summary: 'Shipment documentation, tracking integrations, and route and operations analytics.',
    opportunities: ['Shipping document capture', 'Operations dashboards', 'Carrier and system integrations']
  },
  {
    slug: 'startups',
    icon: 'rocket',
    name: 'Startups',
    summary: 'MVP engineering, AI feature integration and cloud foundations that grow with the product.',
    opportunities: ['MVP and product builds', 'AI feature integration', 'Cloud and DevOps setup']
  }
];
