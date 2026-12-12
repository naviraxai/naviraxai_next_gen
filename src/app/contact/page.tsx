import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Contact Navirax AI about AI solutions, software development, automation, cloud, data or partnership opportunities.',
  path: '/contact'
});

const reasons = [
  { icon: 'brain', title: 'Project inquiries', text: 'AI, software, automation, cloud or data initiatives of any size.' },
  { icon: 'users', title: 'Partnerships', text: 'Technology, channel and co-development collaborations.' },
  { icon: 'rocket', title: 'Startups', text: 'MVPs, AI features and technical foundations for new products.' }
] as const;

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s build <span className="text-gradient">together</span>.
          </>
        }
        lead="Tell us about your business, your challenge or your idea. We welcome project inquiries and early partnership opportunities."
      />

      <section className="section contact-section" aria-label="Contact form and details">
        <div className="container contact-layout">
          <Reveal className="contact-card">
            <h2>Business inquiry</h2>
            <p className="muted">
              Fields marked <span className="req">*</span> are required.
            </p>
            <ContactForm />
          </Reveal>

          <aside className="contact-aside" aria-label="Contact information">
            <Reveal delay={100} className="aside-block">
              <h2 className="h3">What you can contact us about</h2>
              <ul className="reason-list">
                {reasons.map((r) => (
                  <li key={r.title}>
                    <span className="card-icon">
                      <Icon name={r.icon} size={20} />
                    </span>
                    <div>
                      <h3>{r.title}</h3>
                      <p>{r.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} className="aside-block">
              <h2 className="h3">Contact details</h2>
              <address>
                <ul className="detail-list">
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
                  <li>
                    <Icon name="clock" size={18} />
                    <span>{contact.responseTime}</span>
                  </li>
                </ul>
              </address>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
