export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Navirax AI',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#050a18',
    theme_color: '#050a18',
    icons: [
      { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  };
}
