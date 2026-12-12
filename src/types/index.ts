import type { IconName } from '@/components/ui/Icon';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  icon: IconName;
  name: string;
  short: string;
  description: string;
  capabilities: string[];
  outcomes: string[];
}

export interface Industry {
  slug: string;
  icon: IconName;
  name: string;
  summary: string;
  opportunities: string[];
}

export interface InnovationArea {
  icon: IconName;
  title: string;
  text: string;
  points: string[];
}
