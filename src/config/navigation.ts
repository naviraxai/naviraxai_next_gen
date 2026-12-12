import type { NavItem } from '@/types';

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Platform', href: '/platform' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Innovation', href: '/innovation' },
  { label: 'About', href: '/about' }
];

export const legalNav: NavItem[] = [
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' }
];

/**
 * Routes reserved for future expansion. Add the page under src/app/<route>
 * and move the entry into mainNav when it goes live.
 *   /services/[slug]  /case-studies  /products  /ai-tools
 *   /careers  /insights  /portal  /book
 */
