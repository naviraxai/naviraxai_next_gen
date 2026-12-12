export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

const routes = [
  { path: '', priority: 1 },
  { path: '/platform', priority: 0.95 },
  { path: '/about', priority: 0.8 },
  { path: '/services', priority: 0.9 },
  { path: '/industries', priority: 0.8 },
  { path: '/innovation', priority: 0.7 },
  { path: '/contact', priority: 0.9 },
  { path: '/privacy-policy', priority: 0.3 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${siteConfig.url}${r.path}/`,
    lastModified,
    changeFrequency: 'monthly',
    priority: r.priority
  }));
}
