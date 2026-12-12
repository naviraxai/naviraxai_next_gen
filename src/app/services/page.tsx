import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { Commitments } from '@/components/sections/Commitments';
import { PlatformCallout } from '@/components/sections/PlatformCallout';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description:
    'Explore the service areas Navirax AI intends to offer: AI and agentic AI, custom software, business process automation, cloud and DevOps, data and analytics, and digital transformation.',
  path: '/services'
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Intelligent solutions across <span className="text-gradient">six business verticals</span>.
          </>
        }
        lead="These are the service areas Navirax AI intends to offer as we launch. Each can be engaged on its own or combined into a complete transformation programme."
      >
        <nav className="jump-nav" aria-label="Service areas">
          {services.map((s) => (
            <Link key={s.slug} href={`#${s.slug}`}>
              <Icon name={s.icon} size={16} />
              {s.name}
            </Link>
          ))}
        </nav>
      </PageHero>

      <section className="section" aria-label="Service details">
        <div className="container service-list">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug} id={s.slug} className="service-row" aria-labelledby={`${s.slug}-t`}>
              <div className="service-head">
                <div className="service-meta">
                  <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="card-icon card-icon-lg">
                    <Icon name={s.icon} size={28} />
                  </span>
                </div>
                <h2 id={`${s.slug}-t`}>{s.name}</h2>
                <p>{s.description}</p>
                <ButtonLink href={`/contact?service=${s.slug}`} variant="ghost" arrow>
                  Discuss this service
                </ButtonLink>
              </div>
              <div className="service-body">
                <h3 className="mini-title">Capabilities</h3>
                <ul className="check-list">
                  {s.capabilities.map((c) => (
                    <li key={c}>
                      <Icon name="check" size={18} />
                      {c}
                    </li>
                  ))}
                </ul>
                <h3 className="mini-title">Intended outcomes</h3>
                <ul className="tag-list">
                  {s.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PlatformCallout alt />

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            id="process-title"
            eyebrow="Delivery model"
            title="How an engagement will work"
            lead="Every service follows the same transparent, iterative approach."
          />
          <ProcessTimeline />
        </div>
      </section>

      <Commitments alt />

      <CtaBand title="Not sure which service fits? Let's talk it through." />
    </>
  );
}
