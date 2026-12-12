import Image from 'next/image';
import Link from 'next/link';
import { legalNav, mainNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { services } from '@/content/services';
import { Icon, type IconName } from '@/components/ui/Icon';
import { CookieSettingsButton } from './AnalyticsProvider';

const socialDefs: { key: keyof typeof siteConfig.social; label: string; icon: IconName }[] = [
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' },
  { key: 'x', label: 'X', icon: 'x' },
  { key: 'github', label: 'GitHub', icon: 'github' },
  { key: 'youtube', label: 'YouTube', icon: 'youtube' }
];

export function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/img/logo-header.png" alt={siteConfig.name} width={440} height={121} />
          <p>{siteConfig.tagline}</p>
          <ul className="socials" aria-label="Social profiles">
            {socialDefs.map(({ key, label, icon }) => {
              const url = siteConfig.social[key];
              return (
                <li key={key}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer me" aria-label={label}>
                      <Icon name={icon} size={18} />
                    </a>
                  ) : (
                    <span className="is-placeholder" title={`${label} profile – to be added`}>
                      <Icon name={icon} size={18} />
                      <span className="sr-only">{label} profile – to be added</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-labelledby="f-company">
          <h2 id="f-company">Company</h2>
          <ul>
            {[...mainNav, ...legalNav].map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="f-services">
          <h2 id="f-services">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <address>
            <ul className="footer-contact">
              <li>
                <Icon name="mail" size={18} />
                {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <span className="placeholder">{contact.emailPlaceholder}</span>}
              </li>
              <li>
                <Icon name="phone" size={18} />
                {contact.phone ? <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a> : <span className="placeholder">{contact.phonePlaceholder}</span>}
              </li>
              <li>
                <Icon name="pin" size={18} />
                {contact.address ? <span>{contact.address}</span> : <span className="placeholder">{contact.addressPlaceholder}</span>}
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
        <p className="footer-legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <CookieSettingsButton />
          <span>{siteConfig.domain}</span>
        </p>
      </div>
    </footer>
  );
}
