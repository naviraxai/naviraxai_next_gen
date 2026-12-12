import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

interface PageMeta {
  title?: string;
  description?: string;
  path: string;
  noIndex?: boolean;
}

/** Builds consistent per-page metadata (title, canonical, Open Graph, Twitter). */
export function buildMetadata({ title, description, path, noIndex }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const desc = description ?? siteConfig.description;
  path = path.endsWith('/') ? path : `${path}/`;
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website',
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description: desc,
      images: [{ url: '/img/og.jpg', width: 1200, height: 629, alt: siteConfig.name }]
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: ['/img/og.jpg']
    }
  };
}
