import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { Integrated } from '@/components/sections/Integrated';
import { TechStack } from '@/components/sections/TechStack';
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
    'Navirax AI services: AI & intelligent automation, enterprise software & digital transformation, and cloud, DevOps & managed technology.',
  path: '/services'
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Three pillars of <span className="text-gradient">intelligent business technology</span>.
          </>
        }
        lead="AI & intelligent automation, enterprise software and cloud technology. Engage one pillar on its own, or combine all three into a single solution delivered by one accountable team."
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
                <p className="service-tagline">{s.tagline}</p>
                <h2 id={`${s.slug}-t`}>{s.name}</h2>
                <p>{s.description}</p>
                <h3 className="mini-title">Ideal for</h3>
                <ul className="tag-list ideal-list">
                  {s.idealFor.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <ButtonLink href={`/contact?service=${s.slug}`} variant="ghost" arrow>
                  Discuss this service
                </ButtonLink>
              </div>
              <div className="service-body">
                <h3 className="mini-title">What we deliver</h3>
                <ul className="check-list">
                  {s.capabilities.map((c) => (
                    <li key={c}>
                      <Icon name="check" size={18} />
                      {c}
                    </li>
                  ))}
                </ul>
                <h3 className="mini-title">What you get</h3>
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

      <Integrated alt />

      <TechStack />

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
