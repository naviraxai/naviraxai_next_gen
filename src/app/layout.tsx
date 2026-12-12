import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnalyticsProvider } from '@/components/layout/AnalyticsProvider';
import { siteConfig } from '@/config/site';
import '@/styles/globals.css';

const inter = localFont({
  src: './fonts/inter.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap'
});

const grotesk = localFont({
  src: './fonts/space-grotesk.woff2',
  variable: '--font-grotesk',
  weight: '300 700',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/img/favicon-32.png', sizes: '32x32', type: 'image/png' }],
    apple: '/img/apple-touch-icon.png'
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: '/img/og.jpg', width: 1200, height: 629, alt: siteConfig.name }]
  },
  twitter: { card: 'summary_large_image', title: siteConfig.title, description: siteConfig.description, images: ['/img/og.jpg'] }
};

export const viewport: Viewport = {
  themeColor: '#050a18',
  colorScheme: 'dark'
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/img/icon-512.png`,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  email: siteConfig.contact.email || undefined,
  telephone: siteConfig.contact.phone || undefined,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cloud 9 Apartment, Vaishali Sector 1',
    addressLocality: 'Ghaziabad',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201010',
    addressCountry: 'IN'
  },
  founder: { '@type': 'Person', name: siteConfig.founder.name, jobTitle: siteConfig.founder.role, image: `${siteConfig.url}${siteConfig.founder.photo}`, sameAs: [siteConfig.founder.linkedin] },
  sameAs: Object.values(siteConfig.social).filter(Boolean)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <AnalyticsProvider />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
